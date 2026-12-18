import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
