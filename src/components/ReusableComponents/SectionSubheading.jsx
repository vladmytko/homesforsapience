export default function SectionSubheading({ children, id, className = ""}) {
    return (
        <h2
            id={id}
            className={`text-[#31110f] font-[Georgia] mt-1 mb-2 text-2xl md:text-3xl font-bold tracking-tight ${className}`}
        >
            {children}
        </h2>
    )
}