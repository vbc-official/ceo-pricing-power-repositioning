#!/usr/bin/env python3
"""Python runner and input validator for ceo-pricing-power-repositioning."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "487",
  "slug": "ceo-pricing-power-repositioning",
  "title": "Tái định vị thương hiệu và nâng sức mạnh định giá (Pricing Power)",
  "description": "Lộ trình nâng cấp định vị thương hiệu từ cạnh tranh giá rẻ sang định vị giá trị cao, thiết kế cấu trúc gói sản phẩm theo giá trị cảm nhận (Value-based Pricing) để tăng biên lợi nhuận mà không làm sụt giảm doanh số.",
  "category": "Chiến lược CEO, Quản trị & Khởi nghiệp",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Cơ cấu giá & Biên lợi nhuận hiện tại",
      "detail": "Giá bán trung bình, giá vốn, tỷ lệ chiết khấu thực tế và biên lợi nhuận từng SKU/gói dịch vụ."
    },
    {
      "field": "Dữ liệu giá đối thủ & Phân khúc thị trường",
      "detail": "Mặt bằng giá của đối thủ trực tiếp và phân khúc cao cấp hơn mà công ty hướng tới."
    },
    {
      "field": "Khảo sát giá trị khách hàng (WTP)",
      "detail": "Mức sẵn sàng chi trả của khách hàng và những yếu tố khách hàng đánh giá cao nhất."
    },
    {
      "field": "Tài sản thương hiệu & Điểm chạm khách hàng",
      "detail": "Bao bì, website, đội ngũ bán hàng, dịch vụ hậu mãi và câu chuyện thương hiệu hiện tại."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Đo lường độ co giãn giá và Giá trị kinh tế thực (EVC)",
      "actions": [
        "Tính toán Giá trị kinh tế thực (Economic Value to Customer) mà sản phẩm tạo ra cho khách hàng (tiết kiệm thời gian, tăng doanh thu, giảm rủi ro) so với phương án thay thế.",
        "Phân tích dữ liệu bán hàng quá khứ xem phân khúc khách hàng nào ít nhạy cảm về giá nhất nhưng mang lại lợi nhuận cao nhất."
      ]
    },
    {
      "stepTitle": "Tái thiết kế định vị giá trị và Tín hiệu thương hiệu (Brand Signals)",
      "actions": [
        "Nâng cấp toàn bộ điểm chạm tương xứng với mức giá mới: bao bì, giao diện, quy trình tư vấn chuyên gia, chế độ bảo hành/cam kết kết quả.",
        "Xây dựng câu chuyện định vị mới tập trung vào Kết quả & Đẳng cấp thay vì nói về Tính năng & Giá rẻ."
      ]
    },
    {
      "stepTitle": "Thiết kế cấu trúc gói giá 3 tầng (Good - Better - Best)",
      "actions": [
        "Xây dựng 3 gói sản phẩm/dịch vụ rõ ràng: Gói Cơ bản (giữ chân khách nhạy cảm giá), Gói Tiêu chuẩn (tối ưu lợi nhuận - mục tiêu bán chính), Gói Cao cấp (mỏ neo giá - Price Anchor).",
        "Sử dụng các giá trị gia tăng chi phí thấp nhưng giá trị cảm nhận cao (báo cáo riêng, hỗ trợ ưu tiên, bảo hành mở rộng) cho gói cao cấp."
      ]
    },
    {
      "stepTitle": "Thực thi lộ trình tăng giá có kiểm soát (Grandfathering & Testing)",
      "actions": [
        "Thử nghiệm mức giá mới trên tệp khách hàng mới trước khi áp dụng cho toàn bộ thị trường.",
        "Áp dụng chính sách ưu đãi chuyển tiếp (Grandfathering) hoặc tặng thêm giá trị tương xứng cho khách hàng cũ trung thành khi thông báo điều chỉnh giá."
      ]
    },
    {
      "stepTitle": "Huấn luyện đội ngũ bán hàng và đo lường tác động sau tăng giá",
      "actions": [
        "Đào tạo đội ngũ Sales cách xử lý từ chối về giá, cấm tuyệt đối việc tự ý giảm giá để chốt đơn nhanh.",
        "Theo dõi sát 3 chỉ số trong 60 ngày: Biên lợi nhuận gộp tuyệt đối, Tỷ lệ chuyển đổi (Win Rate) và Tỷ lệ giữ chân khách hàng."
      ]
    }
  ],
  "rules": [
    "Tác động đòn bẩy của giá: Với doanh nghiệp có biên lợi nhuận ròng 10%, việc tăng giá bán 5% (giữ nguyên sản lượng) có thể làm tăng lợi nhuận ròng lên tới 50%.",
    "Quy tắc 3 gói (Tiered Pricing): Gói Cao cấp (Best) thường định giá cao hơn gói Tiêu chuẩn (Better) từ 1.5x đến 2.5x để tạo hiệu ứng mỏ neo.",
    "Công thức Giá trị định giá: Giá bán mục tiêu = Giá tham chiếu đối thủ + (50% đến 70% Giá trị khác biệt tăng thêm)."
  ],
  "pitfalls": [
    "Tăng giá bán nhưng không nâng cấp trải nghiệm, bao bì hay dịch vụ đi kèm khiến khách hàng cảm thấy bị 'chặt chém'.",
    "Chưa thay đổi tư duy của đội ngũ bán hàng, dẫn đến Sales vẫn xin sếp giảm giá 10-20% theo thói quen cũ.",
    "Tăng giá đột ngột cho khách hàng cũ mà không báo trước hoặc không có lý do nâng cấp giá trị thuyết phục."
  ],
  "checklist": [
    "Báo cáo phân tích Giá trị kinh tế khách hàng (EVC) và độ nhạy cảm giá.",
    "Bảng cấu trúc 3 gói sản phẩm/dịch vụ (Good - Better - Best) kèm bảng giá mới.",
    "Kế hoạch nâng cấp điểm chạm thương hiệu và bộ kịch bản Sales xử lý từ chối về giá.",
    "Thông báo điều chỉnh giá & chính sách chuyển tiếp dành cho khách hàng hiện hữu."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
