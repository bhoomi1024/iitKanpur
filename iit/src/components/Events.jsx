import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquareShare } from "lucide-react";

export default function Events() {
  const [activeShare, setActiveShare] = useState(null);

  const events = [
    {
      title: "Abhivyakti 2025",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.",
      date: "17–19 January",
      year: "2025",
      place: "IIT Kanpur",
      img: "/ab.jpg",
      link: "https://siicincubator.com/",
    },
    {
      title: "Aarohan",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
      date: "17–19 January",
      year: "2025",
      place: "IIT Kanpur",
      img: "/aarohann.jpg",
      link: "https://siicincubator.com/",
    },
  ];

  const handleShare = (link) => {
    navigator.clipboard.writeText(link);
    alert("Link copied to clipboard!");
  };

  return (
    <section className="px-8 py-16">
      {/* Section Heading */}
      <h2 className="text-4xl text-gray-600 mb-10">
        Upcoming <span className="text-orange-500 font-bold">Events</span>
      </h2>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className={`${
              index === 0 ? "md:col-span-2" : ""
            } bg-white rounded-2xl shadow-lg overflow-hidden relative`}
          >
            {/* Image */}
            <div className="pt-6 px-4 pb-4">
              <img
                src={event.img}
                alt={event.title}
                className="w-full h-80 object-cover rounded-xl"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="font-bold text-xl">{event.title}</h3>
              <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                {event.desc}
              </p>

              {/* Divider Line + Place | Date | Year */}
              <div className="mt-6 border-t border-gray-200 pt-4 flex items-center text-sm text-gray-700 divide-x divide-gray-300">
                <span className="px-3">{event.place}</span>
                <span className="px-3">{event.date}</span>
                <span className="px-3">{event.year}</span>
              </div>
            </div>

            {/* Share Icon */}
            <div className="absolute bottom-4 right-4">
              <button
                onClick={() =>
                  setActiveShare(activeShare === index ? null : index)
                }
              >
                <MessageSquareShare
                  size={20}
                  className="text-gray-500 cursor-pointer hover:text-orange-500"
                />
              </button>

              {/* Share Menu */}
              {activeShare === index && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-10 right-0 bg-white shadow-lg rounded-lg border border-gray-200 w-40"
                >
                  <ul className="flex flex-col text-sm text-gray-700">
                    <li
                      onClick={() => handleShare(event.link)}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      📋 Copy Link
                    </li>
                    <li
                      onClick={() =>
                        window.open(
                          `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                            event.link
                          )}`,
                          "_blank"
                        )
                      }
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      🐦 Share on Twitter
                    </li>
                    <li
                      onClick={() =>
                        window.open(
                          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                            event.link
                          )}`,
                          "_blank"
                        )
                      }
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      💼 Share on LinkedIn
                    </li>
                  </ul>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
