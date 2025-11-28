import React from "react";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getLongUrl } from "../db/apiUrls";
import { BarLoader } from "react-spinners";
import { storeClicks } from "../db/apiClicks";

const RedirectLink = () => {
  const { id } = useParams();

  const { loading, data, fn } = useFetch(getLongUrl, id);

  const { loading: loadingClicks, fn: fnClicks } = useFetch(storeClicks, {
    id: data?.id,
    originalUrl: data?.original_url,
  });

  React.useEffect(() => {
    fn();
  }, []);

  React.useEffect(() => {
    if (data && !loading) {
      fnClicks();
    }
  }, [loading]);

  if (loading || loadingClicks) {
    return (
      <>
        <BarLoader width={"100%"} color="#36d7b7" />
        <br />
        Redirecting...
      </>
    );
  }

  return null;
};

export default RedirectLink;
