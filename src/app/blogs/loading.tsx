export default function Loading() {
    return <LoadingSkeleton />
}

function LoadingSkeleton() {
    return (
        <div style={{ fontSize: '18px', color: 'gray' }}>
            Loading (blog index)...
        </div>
    );
}