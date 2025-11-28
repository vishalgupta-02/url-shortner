import React from "react";
import { BarLoader } from "react-spinners";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Button from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Filter } from "lucide-react";
import Error from "../components/custom/Error";
import { UrlState } from "../store/Context";
import useFetch from "../hooks/useFetch";
import { getUrls } from "../db/apiUrls";
import { getClicks } from "../db/apiClicks";
import LinkCard from "../components/custom/LinkCard";
import CreateLink from "../components/custom/CreateLink";

const DashboardPage = () => {
  const [searchQuery, setSearchQuery] = React.useState("");

  const { user } = UrlState();
  const {
    data: urls,
    error,
    loading,
    fn: UrlsFn,
  } = useFetch(getUrls, user?.id);

  const {
    data: clicks,
    error: clicksError,
    loading: clicksLoading,
    fn: clicksFn,
  } = useFetch(
    getClicks,
    urls?.map((url) => url?.id)
  );

  React.useEffect(() => {
    UrlsFn();
  }, []);

  React.useEffect(() => {
    if (urls) {
      clicksFn();
    }
  }, [urls?.length]);

  const filteredUrls = urls?.filter((url) =>
    url.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      {loading && clicksLoading && <BarLoader width={"100%"} color="#36d7b7" />}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Links Created</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{urls?.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Clicks</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{clicks?.length}</p>
          </CardContent>
          {clicksError && <Error message={clicksError.message} />}
        </Card>
      </div>
      <div className="flex justify-between">
        <h1 className="text-4xl font-extrabold">My Links</h1>
        <div>
          <CreateLink />
        </div>
      </div>
      <div className="relative">
        <Input
          placeholder="Search links..."
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
      </div>
      {error && (
        <Error
          message={error?.message || "No links found. Create your first link!"}
        />
      )}
      {filteredUrls?.map((url, index) => {
        return <LinkCard key={index} url={url} fetchUrls={UrlsFn} />;
      })}
    </div>
  );
};

export default DashboardPage;
