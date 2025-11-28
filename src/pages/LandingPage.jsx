import React from "react";
import { Input } from "../components/ui/input";
import Button from "../components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const [longUrl, setLongUrl] = React.useState("");
  const navigate = useNavigate();

  const handleShorten = (e) => {
    e.preventDefault();

    if (longUrl) {
      navigate(`/auth?createNew=${longUrl}`);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="my-10 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-bold w-full max-w-7xl mx-auto">
        The Ultimate URL Shortener: Simplify, Share, and Track Your Links
      </h2>
      <form
        className="sm:h-14 flex flex-col sm:flex-row w-full md:w-2/4 gap-2"
        onSubmit={handleShorten}
      >
        <Input
          type="url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          className="h-full flex-1 py-4 px-4"
          placeholder="Enter your long URL here"
        />
        <Button className="h-full" type="submit" variant="destructive">
          Shorten
        </Button>
      </form>

      <img src="/banner.png" alt="banner" className="w-full my-11 md:px-11" />

      <Accordion type="single" collapsible className="w-full md:w-2/4 md:px-11">
        <AccordionItem value="item-1">
          <AccordionTrigger>How does it work?</AccordionTrigger>
          <AccordionContent className="text-zinc-400">
            Our URL shortener takes your long URLs and converts them into
            concise, easy-to-share links. Simply enter your URL, and with a
            click of a button, receive a shortened version that redirects to the
            original URL.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Is it free to use?</AccordionTrigger>
          <AccordionContent className="text-zinc-400">
            Yes! Our URL shortening service is completely free to use. You can
            shorten as many URLs as you like without any cost.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>
            Can I track the performance of my shortened URLs?
          </AccordionTrigger>
          <AccordionContent className="text-zinc-400">
            Absolutely! We provide analytics for each shortened URL, allowing
            you to monitor click-through rates, geographic data, and more.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger>
            Are the shortened URLs customizable?
          </AccordionTrigger>
          <AccordionContent className="text-zinc-400">
            Yes, we offer options to customize your shortened URLs with custom
            aliases, making them more memorable and brand-friendly.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default LandingPage;
