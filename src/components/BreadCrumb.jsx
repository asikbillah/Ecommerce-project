import { useLocation } from 'react-router';


const BreadCrumb = () => {
    let {pathname} = useLocation()
    let PathnameLocation = pathname.split('/')

    return (
        <>
            <div className='flex gap-3.5'>
                <h2>Home</h2>
                <h2>/</h2>
                <h2>{PathnameLocation}</h2>
            </div>
        </>
    )
}

export default BreadCrumb;
