# build_courses.ps1 — 공공데이터 CSV에서 광주 러닝 코스 후보 표(courses.csv)를 만든다
# 사용법: powershell -ExecutionPolicy Bypass -File build_courses.ps1 -RawDir <원본 CSV 폴더> -OutFile courses.csv
# 원본 파일 이름(공공데이터포털에서 받은 그대로):
#   전국도시공원정보표준데이터.csv · 전국길관광정보표준데이터.csv
#   *동구_가로등현황*.csv · *서구_가로등설치현황*.csv · *남구_가로등 현황*.csv · *광산구_가로등 현황*.csv
param(
  [Parameter(Mandatory)][string]$RawDir,
  [string]$OutFile = "courses.csv",
  [int]$MinAreaM2 = 10000,      # 이보다 작은 공원은 뺀다 (제안: 1만㎡ ≈ 한 바퀴 0.35km)
  [int]$LampRadiusM = 300       # 공원 중심에서 이 거리 안의 가로등을 센다 (제안)
)
$ErrorActionPreference = "Stop"
$cp949 = [Text.Encoding]::GetEncoding(949)
function Read-Csv949([string]$pattern) {
  $f = Get-ChildItem -LiteralPath $RawDir -Filter $pattern | Select-Object -First 1
  if (-not $f) { Write-Warning "없음: $pattern"; return @() }
  [IO.File]::ReadAllText($f.FullName, $cp949) | ConvertFrom-Csv
}
$GuRe = '(전남광주통합특별시|광주광역시)\s*(동구|서구|남구|북구|광산구)'
function Get-Gu([string]$s) { if ($s -match $GuRe) { $Matches[2] } else { $null } }

# 1) 가로등 좌표 (동구 · 서구: 가로등 1개씩 / 남구: 분전함 위치 / 광산구: 좌표 없음 / 북구: 자료 없음)
$lamps = New-Object System.Collections.Generic.List[object]
foreach ($p in @(@{pat='*동구_가로등*'; gu='동구'}, @{pat='*서구_가로등*'; gu='서구'}, @{pat='*남구_가로등*'; gu='남구'})) {
  foreach ($r in (Read-Csv949 $p.pat)) {
    $la = 0.0; $lo = 0.0
    if (-not [double]::TryParse($r.'위도', [ref]$la) -or -not [double]::TryParse($r.'경도', [ref]$lo)) { continue }
    if ($la -gt 100) { $t = $la; $la = $lo; $lo = $t }   # 서구 파일은 위도 · 경도 열이 바뀌어 있다
    $lamps.Add([pscustomobject]@{ gu = $p.gu; lat = $la; lng = $lo })
  }
}
# 격자(약 0.005도)로 나눠 가까운 가로등만 빨리 찾는다
$grid = @{}
foreach ($l in $lamps) {
  $k = "{0}_{1}" -f [math]::Floor($l.lat / 0.005), [math]::Floor($l.lng / 0.005)
  if (-not $grid.ContainsKey($k)) { $grid[$k] = New-Object System.Collections.Generic.List[object] }
  $grid[$k].Add($l)
}
function Count-Lamps([double]$lat, [double]$lng) {
  $n = 0; $ci = [math]::Floor($lat / 0.005); $cj = [math]::Floor($lng / 0.005)
  for ($i = $ci - 1; $i -le $ci + 1; $i++) { for ($j = $cj - 1; $j -le $cj + 1; $j++) {
    $k = "{0}_{1}" -f $i, $j
    if ($grid.ContainsKey($k)) { foreach ($l in $grid[$k]) {
      $dy = ($l.lat - $lat) * 111000; $dx = ($l.lng - $lng) * 111000 * [math]::Cos($lat * [math]::PI / 180)
      if ([math]::Sqrt($dx * $dx + $dy * $dy) -le $LampRadiusM) { $n++ }
    } }
  } }
  $n
}

# 2) 공원
$keepTypes = '근린공원','수변공원','체육공원','역사공원','문화공원','도시농업공원'
$parks = @{}
foreach ($r in (Read-Csv949 '전국도시공원정보표준데이터*.csv')) {
  $gu = Get-Gu ($r.'소재지지번주소' + ' ' + $r.'소재지도로명주소')
  if (-not $gu) { continue }
  if ($keepTypes -notcontains $r.'공원구분') { continue }
  $area = 0.0; $la = 0.0; $lo = 0.0
  if (-not [double]::TryParse($r.'공원면적', [ref]$area) -or $area -lt $MinAreaM2) { continue }
  if (-not [double]::TryParse($r.'위도', [ref]$la) -or -not [double]::TryParse($r.'경도', [ref]$lo)) { continue }
  $key = "$gu|$($r.'공원명')"
  if ($parks.ContainsKey($key) -and $parks[$key].date -ge $r.'데이터기준일자') { continue }   # 옛 이름 · 새 이름으로 두 번 들어간 공원은 최신 것만
  $parks[$key] = [pscustomobject]@{ r = $r; gu = $gu; area = $area; lat = $la; lng = $lo; date = $r.'데이터기준일자' }
}
# 이름만 다르고 면적 · 위치가 같은 공원(예: 송산 / 송산공원)은 하나만 남긴다
$same = @{}
$uniq = foreach ($p in ($parks.Values | Sort-Object { $_.r.'공원명'.Length } -Descending)) {
  $k = "{0}|{1}" -f $p.gu, [int]$p.area
  if ($same.ContainsKey($k)) { continue }; $same[$k] = 1; $p
}
$rows = foreach ($p in $uniq) {
  $loop = 2 * [math]::Sqrt([math]::PI * $p.area) / 1000   # 공원을 원으로 보고 한 바퀴 둘레를 짐작 (제안)
  $lampNote = switch ($p.gu) { '동구' {'가로등'} '서구' {'가로등'} '남구' {'분전함'} default {'자료 없음'} }
  [pscustomobject]@{
    이름 = $p.r.'공원명'; 종류 = $p.r.'공원구분'; 구 = $p.gu
    주소 = $(if ($p.r.'소재지도로명주소') { $p.r.'소재지도로명주소' } else { $p.r.'소재지지번주소' })
    위도 = $p.lat; 경도 = $p.lng
    거리_km = [math]::Round($loop, 2); 거리_기준 = '공원 둘레 추정'
    면적_m2 = [int]$p.area
    운동시설 = $p.r.'공원보유시설(운동시설)'; 편익시설 = $p.r.'공원보유시설(편익시설)'
    가로등_주변 = $(if ($lampNote -eq '자료 없음') { '' } else { Count-Lamps $p.lat $p.lng }); 가로등_기준 = $lampNote
    출처 = '전국도시공원정보표준데이터'; 기준일 = $p.date
  }
}

# 3) 걷기 길 (좌표가 없어 가로등은 못 셈)
$seen = @{}
$rows += foreach ($r in (Read-Csv949 '전국길관광정보표준데이터*.csv')) {
  $gu = Get-Gu ($r.'시작지점소재지지번주소' + ' ' + $r.'시작지점도로명주소')
  if (-not $gu) { continue }
  $km = 0.0; if (-not [double]::TryParse($r.'총길이', [ref]$km)) { continue }
  if ($seen.ContainsKey($r.'길명')) { continue }; $seen[$r.'길명'] = 1
  [pscustomobject]@{
    이름 = $r.'길명'; 종류 = '걷기 길'; 구 = $gu
    주소 = $(if ($r.'시작지점도로명주소') { "$($r.'시작지점명') ($($r.'시작지점도로명주소'))" } else { "$($r.'시작지점명') ($($r.'시작지점소재지지번주소'))" })
    위도 = ''; 경도 = ''; 거리_km = $km; 거리_기준 = '길 총길이'; 면적_m2 = ''
    운동시설 = ''; 편익시설 = ''; 가로등_주변 = ''; 가로등_기준 = '좌표 없음'
    출처 = '전국길관광정보표준데이터'; 기준일 = $r.'데이터기준일자'
  }
}

$rows | Sort-Object 구, 종류, 이름 | Export-Csv -LiteralPath $OutFile -NoTypeInformation -Encoding UTF8
Write-Host ("완료: {0}줄 → {1} (가로등 좌표 {2}개, 반경 {3}m)" -f @($rows).Count, $OutFile, $lamps.Count, $LampRadiusM)
