import { useParams } from "react-router-dom";

function UserDetails() {
    const { id } = useParams();

    return (
        <div className="bg-gray-800 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-pink-400">
                User Details
            </h3>
            <p className="mt-2">User ID: {id}</p>
        </div>
    );
}

export default UserDetails;
