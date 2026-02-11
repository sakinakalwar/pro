import { useUser } from "@clerk/clerk-react";
import { Heart } from "lucide-react";
import React, { useEffect, useState } from "react";
import { dummyPublishedCreationData } from "../assets/assets";

function Community() {
  const { user } = useUser();
  const [creations, setCreations] = useState([]);

  // fetch data
  const fetchCreations = async () => {
    setCreations(dummyPublishedCreationData);
  };

  useEffect(() => {
    if (user) {
      fetchCreations();
    }
  }, [user]);

  // ❤️ like / unlike handler
  const handleLike = (index) => {
    setCreations((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          const alreadyLiked = item.likes.includes(user.id);

          return {
            ...item,
            likes: alreadyLiked
              ? item.likes.filter((id) => id !== user.id) // unlike
              : [...item.likes, user.id], // like
          };
        }
        return item;
      })
    );
  };

  return (
    <div className="flex-1 h-full flex flex-col gap-4 p-6">
      <h1 className="text-xl font-semibold">Creations</h1>

      <div className="bg-white h-full w-full rounded-xl overflow-y-scroll flex flex-wrap">
        {creations.map((item, index) => (
          <div
            key={index}
            className="relative group inline-block p-3 w-full sm:w-1/2 lg:w-1/3"
          >
            <img
              src={item.content}
              alt="creation"
              className="w-full h-64 object-cover rounded-lg"
            />

            {/* Overlay */}
            <div className="absolute inset-3 flex flex-col justify-end p-3 rounded-lg
              group-hover:bg-gradient-to-b from-transparent to-black/60 text-white transition">

              <p className="text-sm hidden group-hover:block mb-2">
                {item.prompt}
              </p>

              <div className="flex items-center gap-1 self-end">
                <span>{item.likes.length}</span>

                <Heart
                  onClick={() => handleLike(index)}
                  className={`h-5 w-5 cursor-pointer transition hover:scale-110
                    ${
                      item.likes.includes(user.id)
                        ? "fill-red-500 text-red-600"
                        : "text-white"
                    }`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Community;
