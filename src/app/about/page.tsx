export default async function AboutPage() {

    // Simulate a delay for data fetching
    await new Promise((resolve) => setTimeout(resolve, 3000));

    return (
        <div>
            I am the about page.
        </div>
    );
}