import { readFileSync } from 'node:fs';

const proposal = readFileSync('src/components/ProposalModal.tsx', 'utf8');
const rules = readFileSync('src/utils/genealogyRules.ts', 'utf8');
const relations = rules.slice(rules.indexOf('export function getFamilyRelations'));

const checks = [
  [proposal.includes("!editOnly && targetMember.vai_tro !== 'vo_dau'"), 'Modal thêm con hiển thị với cả con gái'],
  [proposal.includes("id_bo: targetMember.id"), 'Con mới liên kết id_bo tới người đang được chọn'],
  [proposal.includes("vai_tro: 'xuat_dinh'") && proposal.includes("<option value=\"con_gai\">"), 'Có thể tạo con trai hoặc con gái'],
  [rules.includes("current.vai_tro === 'xuat_dinh' || current.vai_tro === 'con_gai'"), 'Quy tắc cho phép người mẹ con_gai nối con'],
  [relations.includes('m.id_bo === member.id'), 'Danh sách con truy vấn theo liên kết id_bo'],
];
for (const [ok, label] of checks) {
  if (!ok) throw new Error(`FAIL: ${label}`);
  console.log(`PASS: ${label}`);
}
console.log(`test-add-child-through-daughter: ${checks.length}/${checks.length} PASS`);
