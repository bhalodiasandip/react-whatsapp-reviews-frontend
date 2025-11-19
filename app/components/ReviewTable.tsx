import { Review } from "../types";


export default function ReviewTable({ reviews }: { reviews: Review[] }) {
return (
<div className="mt-6 overflow-x-auto">
<table className="min-w-full border text-sm">
<thead className="bg-gray-100">
<tr>
<th className="border p-2 text-left">User</th>
<th className="border p-2 text-left">Product</th>
<th className="border p-2 text-left">Review</th>
<th className="border p-2 text-left">Timestamp</th>
</tr>
</thead>
<tbody>
{reviews.map((r) => (
<tr key={r.id}>
<td className="border p-2">{r.user_name}</td>
<td className="border p-2">{r.product_name}</td>
<td className="border p-2">{r.product_review}</td>
<td className="border p-2">{new Date(r.created_at).toLocaleString()}</td>
</tr>
))}
</tbody>
</table>
</div>
);
}