#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="487"
SKILL_SLUG="ceo-pricing-power-repositioning"
REPO_URL="https://github.com/vbc-official/ceo-pricing-power-repositioning.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Cơ cấu giá & Biên lợi nhuận hiện tại" "Giá bán trung bình, giá vốn, tỷ lệ chiết khấu thực tế và biên lợi nhuận từng SKU/gói dịch vụ."
  printf '  - %s: %s\n' "Dữ liệu giá đối thủ & Phân khúc thị trường" "Mặt bằng giá của đối thủ trực tiếp và phân khúc cao cấp hơn mà công ty hướng tới."
  printf '  - %s: %s\n' "Khảo sát giá trị khách hàng (WTP)" "Mức sẵn sàng chi trả của khách hàng và những yếu tố khách hàng đánh giá cao nhất."
  printf '  - %s: %s\n' "Tài sản thương hiệu & Điểm chạm khách hàng" "Bao bì, website, đội ngũ bán hàng, dịch vụ hậu mãi và câu chuyện thương hiệu hiện tại."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo phân tích Giá trị kinh tế khách hàng (EVC) và độ nhạy cảm giá."
  printf '%s\n' "2. [ ] Bảng cấu trúc 3 gói sản phẩm/dịch vụ (Good - Better - Best) kèm bảng giá mới."
  printf '%s\n' "3. [ ] Kế hoạch nâng cấp điểm chạm thương hiệu và bộ kịch bản Sales xử lý từ chối về giá."
  printf '%s\n' "4. [ ] Thông báo điều chỉnh giá & chính sách chuyển tiếp dành cho khách hàng hiện hữu."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
