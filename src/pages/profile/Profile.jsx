import React, { useEffect, useState } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaUserShield,
  FaPhone,
} from "react-icons/fa";


import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase/firebase";
import { Heading2 } from "../../components/Typography";
import { Button } from "../../components/Button";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const currentUser = auth.currentUser;

      if (!currentUser) {
        setLoading(false);
        return;
      }

      const userRef = doc(db, "User", currentUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        setUser(userSnap.data());
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <Heading2 text="MY PROFILE" />
        <p className="mt-5">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6">
        <Heading2 text="MY PROFILE" />
        <p className="mt-5 text-red-500">User not found.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <Heading2 text="MY PROFILE" />

      <div className="bg-white rounded-2xl shadow-lg mt-6 overflow-hidden">
        {/* Cover */}
        <div className="h-36 bg-primary"></div>

        <div className="px-8 pb-8">
          <div className="-mt-16 flex flex-col md:flex-row md:items-end md:justify-between">

            <div className="flex items-end gap-5">

              <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-gray-100 shadow-lg">
                {user.imageUrl ? (
                  <img
                    src={user.imageUrl}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex justify-center items-center text-5xl font-bold text-primary">
                    {user.name?.charAt(0)}
                  </div>
                )}
              </div>

              <div className="mb-2">
                <h2 className="text-3xl font-bold">{user.name}</h2>

                <span className="inline-block mt-2 px-4 py-1 rounded-full bg-primary/10 text-primary">
                  {user.role}
                </span>
              </div>

            </div>

            <Button title="Edit Profile" />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mt-10">

            <InfoCard
              icon={<FaEnvelope />}
              title="Email"
              value={user.email}
            />

            <InfoCard
              icon={<FaUserShield />}
              title="Role"
              value={user.role}
            />

            <InfoCard
              icon={<FaMapMarkerAlt />}
              title="Location"
              value={user.location?.address}
            />

            <div className="bg-gray-50 rounded-xl p-5 ">
              <h3 className="text-xl font-semibold mb-4">
                Emergency Contacts
              </h3>

              <div className="space-y-4">
                {user.emergencyContacts?.map((contact, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg  p-4"
                  >
                    <h4 className="font-semibold">{contact.name}</h4>

                    <p className="flex items-center gap-2 mt-2 text-gray-600">
                      <FaPhone className="text-primary" />
                      {contact.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <div className="bg-gray-50 rounded-xl p-5 ">
      <div className="flex items-center gap-3 text-primary">
        {icon}
        <span className="font-semibold">{title}</span>
      </div>

      <p className="mt-3 text-gray-600">{value}</p>
    </div>
  );
}