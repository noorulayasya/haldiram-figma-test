// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import TrackYourOrder from "@/components/TrackYourOrder/TrackYourOrder";
import { trackYourOrder } from "@/services/trackYourOrder.service";
import { trackOrderWrapper } from "@/utils/trackOrderWrapper";

export default function TrackOrder() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await trackYourOrder();

        //  Safe data handling
        if (!res || !res?.metaobject) {
          setData(null);
        } else {
          setData(res.metaobject);
        }
      } catch (err) {
        console.error("Track Order API Error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchdata();
  }, []);

  //  Loader UI
  if (loading) {
    return (
      <div className="flex h-[300px] items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  //  Error UI
  if (error) {
    return (
      <div className="flex h-[300px] items-center justify-center">
        <p>Something went wrong. Please try again.</p>
      </div>
    );
  }

  //  No data case
  if (!data) {
    return (
      <div className="flex h-[300px] items-center justify-center">
        <p>No data found</p>
      </div>
    );
  }

  // Safe wrapper call
  let trackerContentData = null;
  try {
    trackerContentData = trackOrderWrapper(data);
  } catch (err) {
    console.error("Wrapper Error:", err);
    return (
      <div className="flex h-[300px] items-center justify-center">
        <p>Data processing error</p>
      </div>
    );
  }

  // Final render
  return <TrackYourOrder trackerContentData={trackerContentData} />;
}
