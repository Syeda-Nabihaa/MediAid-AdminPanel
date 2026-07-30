import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { Heading2 } from "../../components/Typography";
import { FileInput, Input, Select, TextArea } from "../../components/InputFields";
import { Button } from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { uploadImage } from "../../service/cloudinaryService";


export default function AddEvents() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const [loading, setLoading] = useState(false);

const onSubmit = async (data) => {
  try {
    setLoading(true);

    let imageUrl = "";

    // Upload image if selected
    if (data.image && data.image.length > 0) {
      imageUrl = await uploadImage(data.image[0]);
    }

    await addDoc(collection(db, "events"), {
      title: data.title,
      description: data.description,
      date: data.date,
      time: data.time,
      location: data.location,
      country: data.country,
      image: imageUrl,
      status: data.status,

      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });

    alert("Event Added Successfully!");

    reset();

    navigate("/events");
  } catch (err) {
    console.error(err);
    alert("Something went wrong.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="p-8">

      <div className="bg-white rounded-xl shadow-lg p-8">

        <Heading2 text="Add New Event" />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 mt-8"
        >

          <Input
            placeholder="Event Title"
            name="title"
            register={register}
            options={{ required: true }}
          />

          <TextArea
            placeholder="Event Description"
            name="description"
            register={register}
            options={{ required: true }}
          />

          <div className="grid grid-cols-2 gap-5">

            <Input
              type="date"
              name="date"
              register={register}
              options={{ required: true }}
            />

            <Input
              type="time"
              name="time"
              register={register}
              options={{ required: true }}
            />

          </div>

          <div className="grid grid-cols-2 gap-5">

            <Input
              placeholder="Location"
              name="location"
              register={register}
              options={{ required: true }}
            />

            <Input
              placeholder="Country"
              name="country"
              register={register}
              options={{ required: true }}
            />

          </div>

          <FileInput register={register} name="image" />
         

          <Select
            name="status"
            register={register}
          >
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </Select>

          <Button
            title={loading ? "Adding..." : "Add Event"}
            color="primary"
          />

        </form>

      </div>
    </div>
  );
}