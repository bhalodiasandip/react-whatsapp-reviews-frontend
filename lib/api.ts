export async function getReviews() {
    const res = await fetch("http://127.0.0.1:8000/api/reviews", {
        cache: "no-store",
    });
    return res.json();
}