import { useEffect, useState } from "react";
import axios from "axios";

export default function AsyncAxiosExample(){
    const [photos, setPhotos] = useState([]);
    useEffect(() => {
        const loadPhotos = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/photos');
                setPhotos(response.data);
            } catch (err) {
                console.error(err)
            }
        };
        loadPhotos();
    }, []);

    return (
        <>
        <h2>photos (Axios with Async/Await)</h2>
        {photos.slice(0, 5).map(p=>(
            <img key={p.id} src={p.thumbnailUrl} alt={p.title} />
        ))}
        </>
    )   

}