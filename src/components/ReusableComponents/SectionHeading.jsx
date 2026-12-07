export default function SectionHeading({ children, id, className = ""}) {
    return (
        <h2
            id={id}
            className={`text-[#31110f] font-[Georgia] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${className}`}
        >
            {children}
        </h2>
    )
}