import { useState } from "react";
import { EventData } from "@/types/events";
import { publicEvents } from "@/lib/publicData";

const useEvents = () => {
  const eventsData: EventData[] = publicEvents;
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);

  return {
    eventsData,
    selectedEvent,
    setSelectedEvent,
    loading: false,
    error: null,
  };
};

export default useEvents;
