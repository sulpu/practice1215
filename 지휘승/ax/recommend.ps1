# recommend.ps1 — courses.csv에서 조건에 맞는 광주 러닝 코스를 골라 준다
# 예: powershell -ExecutionPolicy Bypass -File recommend.ps1                      (광주 전체, 구마다 3곳)
#     powershell -ExecutionPolicy Bypass -File recommend.ps1 -Gu 서구 -Km 5 -Time 밤
param(
  [ValidateSet('전체','동구','서구','남구','북구','광산구')][string]$Gu = '전체',
  [double]$Km = 0,                                    # 0 = 거리 상관없음
  [ValidateSet('상관없음','밤')][string]$Time = '상관없음',
  [int]$Top = 3,
  [string]$Csv = (Join-Path $PSScriptRoot 'courses.csv')
)
$ErrorActionPreference = "Stop"
$all = Import-Csv -LiteralPath $Csv -Encoding UTF8

# 점수 규칙 (제안) — 모두 자료에 있는 숫자로만 계산한다
function Get-Score($c) {
  $s = 0.0; $why = New-Object System.Collections.Generic.List[string]
  $isPark = $c.종류 -ne '걷기 길'
  $len = [double]$c.거리_km
  if ($isPark) {
    $area = [double]$c.면적_m2
    $s += [math]::Log10([math]::Max($area, 10000) / 10000)          # 넓을수록 +, 1만㎡ = 0점
    $why.Add(("{0} · 둘레 약 {1}km(추정)" -f $c.종류, $len))
  } else {
    $s += 0.5
    $why.Add(("걷기 길 · 총 {0}km" -f $len))
  }
  if ($Km -gt 0) {
    if ($isPark) {
      $laps = $Km / [math]::Max($len, 0.1)
      $s += $(if ($laps -le 5) { 2 } else { 2 * 5 / $laps })              # 5바퀴 넘게 돌아야 하면 깎는다
      $why.Add(("{0}km면 약 {1}바퀴" -f $Km, [math]::Ceiling($laps)))
    } else {
      $s += 2 * (1 - [math]::Min([math]::Abs($len - $Km) / $Km, 1))   # 길이가 원하는 거리에 가까울수록 +
    }
  }
  if ($c.가로등_기준 -in '가로등','분전함') {
    $n = [int]$c.가로등_주변
    $why.Add(("반경 300m 안 {0} {1}개" -f $c.가로등_기준, $n))
    if ($Time -eq '밤') { $s += [math]::Min($n / 10, 2) }
  } else {
    $why.Add("가로등: $($c.가로등_기준)")
    if ($Time -eq '밤') { $s -= 1 }                                    # 밤에는 밝기를 확인할 수 없는 곳을 뒤로
  }
  if ($c.운동시설) { $s += 0.3; $why.Add(("운동시설 {0}종" -f @($c.운동시설 -split '\+').Count)) }
  if ($isPark -and $c.주소 -match '\s산\s?\d') { $s -= 0.5; $why.Add('산 번지라 산길일 수 있음') }   # (제안) 포장길이 아닐 수 있어 조금 뒤로
  [pscustomobject]@{ 점수 = [math]::Round($s, 2); 이름 = $c.이름; 구 = $c.구; 주소 = $c.주소; 이유 = ($why -join ' · ') }
}

$gus = if ($Gu -eq '전체') { '동구','서구','남구','북구','광산구' } else { @($Gu) }
Write-Host ("조건: {0} · 거리 {1} · 시간대 {2}" -f $Gu, $(if ($Km -gt 0) { "${Km}km" } else { '상관없음' }), $Time)
foreach ($g in $gus) {
  Write-Host "`n[$g]"
  $all | Where-Object 구 -eq $g | ForEach-Object { Get-Score $_ } |
    Sort-Object 점수 -Descending | Select-Object -First $Top |
    ForEach-Object -Begin { $i = 0 } -Process { $i++; Write-Host ("{0}. {1} ({2})`n   {3}" -f $i, $_.이름, $_.주소, $_.이유) }
}
Write-Host "`n※ 자료에 있는 숫자로만 골랐다. 코스가 열려 있는지 · 실제로 밝은지는 직접 확인할 것"
