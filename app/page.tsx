import ReviewTable from "./components/ReviewTable";
import { getReviews } from "../lib/api";


export default async function Page() {
const reviews = await getReviews();


return (
<div className="max-w-4xl mx-auto p-6">
<h1 className="text-3xl font-semibold mb-4">WhatsApp Product Review Dashboard</h1>
<ReviewTable reviews={reviews} />
</div>
);
}