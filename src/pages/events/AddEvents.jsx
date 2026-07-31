import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { Heading2 } from "../../components/Typography";
import {
  FileInput,
  Input,
  Select,
  TextArea,
} from "../../components/InputFields";
import { Button } from "../../components/Button";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { uploadImage } from "../../service/cloudinaryService";

export default function AddEvents() {
  const navigate = useNavigate();
  const { state } = useLocation();
  console.log(state);
  const { id } = useParams();
  const { register, handleSubmit, reset, setValue, watch } = useForm();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const selectedImage = watch("image");
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      let imageUrl = "";

      // Editing
      if (id) {
        const oldDoc = await getDoc(doc(db, "events", id));

        imageUrl = oldDoc.data().image;

        // Upload new image only if selected
        if (data.image && data.image.length > 0) {
          imageUrl = await uploadImage(data.image[0]);
        }

        await updateDoc(doc(db, "events", id), {
          title: data.title,
          description: data.description,
          date: data.date,
          time: data.time,
          location: data.location,
          country: data.country,
          link: data.link,
          status: data.status,
          image: imageUrl,
          updatedAt: Timestamp.now(),
        });

        alert("Event Updated Successfully!");
      }

      // Adding
      else {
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
          link: data.link,
          status: data.status,
          image: imageUrl,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        });

        alert("Event Added Successfully!");
      }

      reset();
      navigate("/events");
    } catch (err) {
      console.log(err);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (id) {
      fetchEvent();
    }
  }, [id]);
  useEffect(() => {
    if (selectedImage && selectedImage.length > 0) {
      const objectUrl = URL.createObjectURL(selectedImage[0]);

      setImagePreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [selectedImage]);

  const fetchEvent = async () => {
    try {
      const docRef = doc(db, "events", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const event = docSnap.data();

        setValue("title", event.title);
        setValue("description", event.description);
        setValue("date", event.date);
        setValue("time", event.time);
        setValue("location", event.location);
        setValue("country", event.country);
        setValue("link", event.link);
        setValue("status", event.status);
        setImagePreview(event.image);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <Heading2 text={id ? "Edit Event" : "Add New Event"} />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-8">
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

          <div className="space-y-4">
            {imagePreview && (
              <div className="flex justify-center">
                <div className="relative group">
                  <img
                    src={imagePreview}
                    alt="Event preview"
                    className="w-full max-w-md h-60 object-cover rounded-lg shadow-md border border-gray-200"
                  />

                  <button
                    type="button"
                    onClick={() => setImagePreview(null)}
                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 shadow-lg transition-colors"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            <div
              className={`${imagePreview ? "border-t border-gray-200 pt-4" : ""}`}
            >
              <FileInput
                register={register}
                name="image"
                options={!id ? { required: true } : {}}
                className="w-full"
              />
              {!id && (
                <p className="text-xs text-gray-400 mt-1.5">
                  * Image is required
                </p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <Input
              placeholder="Event Link"
              name="link"
              register={register}
              options={{ required: true }}
            />
            <Select name="status" register={register}>
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </Select>
          </div>
          <Button
            color="primary"
            title={
              loading
                ? id
                  ? "Updating..."
                  : "Adding..."
                : id
                  ? "Update Event"
                  : "Add Event"
            }
          />
        </form>
      </div>
    </div>
  );
}
