import { useEffect, useState } from "react";
import { EventData } from "@/types/events";
import { axiosInstance, axiosMultipartInstance } from "@/utils/axiosinstance";



const useEvents = () => {
  const [eventsData, setEventsData] = useState<EventData[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get("/api/events");
        setEventsData(res?.data?.events || []);
      } catch (err) {
        console.log(err);
        setError("Failed to fetch events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return {
    eventsData,
    selectedEvent,
    setSelectedEvent,
    loading,
    error,
  };
};

export default useEvents;
