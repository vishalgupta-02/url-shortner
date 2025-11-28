import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UrlState } from "../store/Context";
import useFetch from "../hooks/useFetch";
import { deleteUrl, getClick, getUrl } from "../db/apiUrls";
import { BarLoader, PulseLoader } from "react-spinners";
import { Copy, Download, LinkIcon, Trash } from "lucide-react";
import Button from "../components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import DeviceInfo from "../components/custom/DeviceInfo";
import LocationStats from "../components/custom/LocationStats";

const Link = () => {
  const { id } = useParams();
  const { user } = UrlState();
  const navigate = useNavigate();

  const {
    loading,
    data: url,
    fn,
    error,
  } = useFetch(getUrl, { id, user_id: user?.id });

  const {
    loading: clickLoading,
    data: clicks,
    fn: clicksFn,
  } = useFetch(getClick, id);

  const { loading: deleteLoading, fn: deleteFn } = useFetch(deleteUrl, id);

  const handleDownload = () => {
    const imageUrl = url?.qr;
    const fileName = url?.title;

    const anchor = document.createElement("a");
    anchor.href = imageUrl;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  if (error) {
    navigate("/dashboard");
  }

  let link = "";
  if (url) {
    link = url?.custom_url ? url?.custom_url : url?.short_url;
  }

  React.useEffect(() => {
    fn();
    clicksFn();
  }, []);

  return (
    <>
      {(loading || clickLoading) && (
        <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />
      )}
      <div className="flex flex-col gap-8 sm:flex-row justify-between">
        <div className="flex flex-col items-start gap-8 rounded-lg sm:w-2/5">
          <span className="text-6xl font-extrabold hover:underline cursor-pointer">
            {url?.title}
          </span>
          <a
            href={`http://capsule.in/${link}`}
            target="_blank"
            className="text-3xl sm:text-4xl text-blue-500 font-bold hover:underline underline-offset-2 cursor-pointer"
          >
            http://capsule.in/{link}
          </a>
          <a
            href={url?.original_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:underline cursor-pointer"
          >
            <LinkIcon className="inline-block ml-2 mb-1 p-1" />
            {url?.original_url}
          </a>
          <span className="flex items-end font-extralight text-sm">
            {new Date(url?.created_at).toLocaleDateString()}
          </span>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              onClick={() =>
                navigator.clipboard.writeText(
                  `http://capsule.in/${
                    url?.custom_url ? url?.custom_url : url?.short_url
                  }`
                )
              }
            >
              <Copy />
            </Button>
            <Button onClick={handleDownload} variant="ghost">
              <Download />
            </Button>
            <Button variant="ghost" onClick={() => deleteFn()}>
              {deleteLoading ? (
                <PulseLoader size={5} color="white" />
              ) : (
                <Trash />
              )}
            </Button>
          </div>
          <img
            src={url?.qr}
            alt="QR Code"
            className="w-full self-center sm:self-start ring ring-blue-500 p-1 object-contain"
          />
        </div>

        <>
          <Card className="sm:w-3/5">
            <CardHeader>
              <CardTitle className="text-4xl font-extrabold">
                Statistics
              </CardTitle>
            </CardHeader>
            {clicks && clicks?.length ? (
              <CardContent className="flex flex-col gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Total Clicks</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{clicks?.length}</p>
                  </CardContent>
                </Card>
                <CardTitle>Location Data</CardTitle>
                <LocationStats stats={clicks} />
                <CardTitle>Device Info</CardTitle>
                <DeviceInfo stats={clicks} />
              </CardContent>
            ) : (
              <CardContent>
                {clickLoading === false
                  ? "No Statistics Available"
                  : "Wait till we load the statistics..."}
              </CardContent>
            )}
          </Card>
        </>
      </div>
    </>
  );
};

export default Link;
