import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { db } from "../../firebase/firebase";
import Loader from "../../components/Loader";
import { UserCard } from "../../components/Cards";

export default function Userdetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchUser = async () => {
    setLoading(true);
    try {
      const docRef = doc(db, "User", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUser({ id: docSnap.id, ...docSnap.data() });
      } else {
        console.log("User not found");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);
  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <Loader />
      </div>
    );
  }

return (
  <div className="p-6">
    <button
      onClick={() => navigate(-1)}
      className="mb-6 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition"
    >
      ← Back
    </button>

    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-primary px-8 py-8 flex items-center gap-6">
        <img
          src={
            user.imageUrl ||
            `https://ui-avatars.com/api/?name=${user.name}&background=ffffff&color=0D8ABC`
          }
          alt={user.name}
          className="w-28 h-28 rounded-full object-cover border-4 border-white"
        />

        <div className="text-white">
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-blue-100">{user.email}</p>

       
        </div>
      </div>

      {/* Body */}
      <div className="grid md:grid-cols-2 gap-8 p-8">

        {/* Personal Information */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-5 border-b pb-2">
            Personal Information
          </h2>

          <div className="space-y-4">
            <UserCard title='Full Name' name={user.name}/>
            <UserCard title='Email' name={user.email}/>
          
                  
          
            
          </div>
        </div>

        {/* Location */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-5 border-b pb-2">
            Location
          </h2>

          <div className="space-y-4">
            <UserCard title="Address" name={user.location?.address || "N/A"}/>
           

            <div>
              <p className="text-gray-500 text-sm">Latitude</p>
              <p>{user.location?.latitude ?? "N/A"}</p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Longitude</p>
              <p>{user.location?.longitude ?? "N/A"}</p>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="md:col-span-2 bg-gray-50 rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-5 border-b pb-2">
            Emergency Contacts
          </h2>

          {user.emergencyContacts?.length ? (
            <div className="grid md:grid-cols-2 gap-6">
              {user.emergencyContacts.map((contact, index) => (
                <div
                  key={index}
                  className=" rounded-lg p-5 bg-white shadow-sm"
                >
                  <h3 className="font-semibold text-primary mb-3">
                    Contact {index + 1}
                  </h3>

                  <div className="space-y-2">
                    <div>
                      <p className="text-gray-500 text-sm">Name</p>
                      <p>{contact.name}</p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-sm">Phone</p>
                      <p>{contact.phone}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No emergency contacts available.</p>
          )}
        </div>
      </div>
    </div>
  </div>
);
}
