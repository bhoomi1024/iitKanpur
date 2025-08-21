import { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

export default function PastEvents() {
  const [current, setCurrent] = useState(0);

  const past = [
    {
      title: "ASEAN – Indian Scale Hub Program 2025",
      place: "Bali",
      date: "5 July, 2025",
      image: "/iitkanpur.jpg",
      link: "https://siicincubator.com/",
    },
    {
      title: "BIS Standards Serving the Startups",
      place: "IIT Kanpur",
      date: "29 June, 2025",
      image: "/iitpeople.jpeg",
      link: "https://siicincubator.com/",
    },
    {
      title: "Bridging the MSME Workforce Gap",
      place: "Lucknow",
      date: "26 June, 2025",
      image: "/iitstartup.jpeg",
      link: "https://siicincubator.com/",
    },
    {
      title: "Innovation Conclave 2025",
      place: "New Delhi",
      date: "15 Aug, 2025",
      image: "abhivyakrtii.jpeg",
      link: "https://siicincubator.com/",
    },
    {
      title: "TechFest Collaboration",
      place: "IIT Bombay",
      date: "1 Sept, 2025",
      image: "/aarohann.jpg",
      link: "https://siicincubator.com/",
    },
    {
      title: "Global Startups Meet",
      place: "Noida",
      date: "1 Dec, 2025",
      image: "/iitstartup.jpeg",
      link: "https://siicincubator.com/",
    },
  ];

  const itemsPerPage = 3;
  const totalPages = Math.ceil(past.length / itemsPerPage);

  const startIndex = current * itemsPerPage;
  const visibleCards = past.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="px-8 py-12 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {/* Left Content */}
        <div className="space-y-2">
          <h2 className="text-2xl text-gray-600 leading-snug">
            A Look Back at our <br />
            <span>Impactful </span>
            <span className="text-orange-500 font-bold">Moments</span>
          </h2>

          <p className="text-gray-700 text-base leading-relaxed">
            Relive the milestones that shaped our journey of innovation and impact.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Our past events showcase the vibrant spirit of collaboration, creativity,
            and growth. Each gathering brought together brilliant minds to share ideas
            and build connections.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            From insightful talks to hands-on workshops, these moments highlight our
            ongoing commitment to innovation and community building. Take a look back
            and celebrate the progress we've made together.
          </p>
        </div>

        {/* Right Carousel */}
        <div className="flex flex-col items-start w-full">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="flex gap-4 justify-start"
          >
            {visibleCards.map((event, index) => (
              <div
                key={index}
                className="w-60 bg-gray-50 rounded-xl shadow-md overflow-hidden"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-36 object-cover"
                />
                <div className="p-4">
                  {/* Title */}
                  <h3 className="font-semibold text-md">{event.title}</h3>

                  {/* Location and Date on the same line with extra space below */}
                  <p className="flex items-center justify-between text-sm text-gray-600 mt-1 mb-3">
                    <span className="flex items-center">
                      <FaMapMarkerAlt className="text-orange-500 mr-1" size={14} />
                      {event.place}
                    </span>
                    <span className="flex items-center">
                      <FaCalendarAlt className="text-orange-500 mr-1" size={14} />
                      {event.date}
                    </span>
                  </p>

                  {/* Original "Go to Website" Link */}
                  <motion.a
                    href={event.link}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="inline-block text-orange-500 font-medium"
                  >
                    Go to Website →
                  </motion.a>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Pagination Dots */}
          <div className="flex justify-start mt-6 space-x-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <div
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full cursor-pointer ${
                  current === index ? "bg-orange-500" : "bg-gray-300"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


