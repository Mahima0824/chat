
const Card = ({ children, padding = 'p-6', className = '' }) => {

    return (
        <div className={`${className} rounded-lg border border-gray-200 dark:border-gray-700 relative dark:bg-gray-800 card-shadow  ${className.includes('bg-') ? '' : 'bg-white'} ${padding} `}>
            {children}
        </div>
    )
}

export default Card;
