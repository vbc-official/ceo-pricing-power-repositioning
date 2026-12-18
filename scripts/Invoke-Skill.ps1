<#
.SYNOPSIS
PowerShell runner for standalone skill repository ceo-pricing-power-repositioning.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ceo-pricing-power-repositioning'
)

$ErrorActionPreference = 'Stop'
$SkillId = '487'
$SkillSlug = 'ceo-pricing-power-repositioning'
$RepoUrl = 'https://github.com/vbc-official/ceo-pricing-power-repositioning.git'

$RequiredInputs = @(
    @{ Field = 'Cơ cấu giá & Biên lợi nhuận hiện tại'; Detail = 'Giá bán trung bình, giá vốn, tỷ lệ chiết khấu thực tế và biên lợi nhuận từng SKU/gói dịch vụ.' },
    @{ Field = 'Dữ liệu giá đối thủ & Phân khúc thị trường'; Detail = 'Mặt bằng giá của đối thủ trực tiếp và phân khúc cao cấp hơn mà công ty hướng tới.' },
    @{ Field = 'Khảo sát giá trị khách hàng (WTP)'; Detail = 'Mức sẵn sàng chi trả của khách hàng và những yếu tố khách hàng đánh giá cao nhất.' },
    @{ Field = 'Tài sản thương hiệu & Điểm chạm khách hàng'; Detail = 'Bao bì, website, đội ngũ bán hàng, dịch vụ hậu mãi và câu chuyện thương hiệu hiện tại.' }
)
$Checklist = @(
    'Báo cáo phân tích Giá trị kinh tế khách hàng (EVC) và độ nhạy cảm giá.',
    'Bảng cấu trúc 3 gói sản phẩm/dịch vụ (Good - Better - Best) kèm bảng giá mới.',
    'Kế hoạch nâng cấp điểm chạm thương hiệu và bộ kịch bản Sales xử lý từ chối về giá.',
    'Thông báo điều chỉnh giá & chính sách chuyển tiếp dành cho khách hàng hiện hữu.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Tái định vị thương hiệu và nâng sức mạnh định giá (Pricing Power)'
            Category = 'Chiến lược CEO, Quản trị & Khởi nghiệp'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
