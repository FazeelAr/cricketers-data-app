import Form from "./Form";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Update() {
    const { id } = useParams();
    const [initialData, setInitialData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`/api/cricketer/${id}/`)
            .then(res => {
                setInitialData(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="text-center mt-8">Loading...</div>;
    if (!initialData) return <div className="text-center mt-8 text-red-500">Cricketer not found.</div>;

    return <Form mode="edit" initialData={initialData} id={id} />;
}

export default Update;


