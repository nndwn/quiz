import loading from "./loading.module.css";

export interface LoadingProps {
    className?: string;
}

export default function Loading({ className }: LoadingProps) {
    return (
        <div className={loading.wrapper}>
            <svg
                className={`${loading.root} ${className ?? ""}`.trim()}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 42.87 43.51"
                role="status"
                aria-label="Memuat"
            >
                <path
                    className={loading.badge}
                    transform="translate(-166.31 111.28)"
                    d="M209.17-89.92a21.74,21.74,0,0,0-19.83-21.31h-0.06a21.42,21.42,0,0,0-22.9,19.84c0,0.52,0,1,0,1.54A22.06,22.06,0,0,0,170-77.63l-3.37,6.18a2.45,2.45,0,0,0-.31,1.2,2.48,2.48,0,0,0,2.48,2.48h19A21.79,21.79,0,0,0,209.17-89.92Z"
                />
                <path
                    className={loading.spinner}
                    pathLength={100}
                    transform="translate(-166.31 111.28)"
                    d="M191.71-99.16a14.63,14.63,0,0,0-5.45-1.23c-2.14,0-4.86,1.15-5.59,3.94-0.92,3.51,1.68,6.07,7,6.93a5.8,5.8,0,0,1,4.59,4A5.25,5.25,0,0,1,190.62-80c-2.69,2.41-8.18,1-10.32-.09"
                />
                <path
                    className={loading.wipe}
                    pathLength={100}
                    transform="translate(-166.31 111.28)"
                    d="M191.71-99.16a14.63,14.63,0,0,0-5.45-1.23c-2.14,0-4.86,1.15-5.59,3.94-0.92,3.51,1.68,6.07,7,6.93a5.8,5.8,0,0,1,4.59,4A5.25,5.25,0,0,1,190.62-80c-2.69,2.41-8.18,1-10.32-.09"
                />
            </svg>
        </div>

    );
}