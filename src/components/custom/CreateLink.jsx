import React, { useEffect } from "react";
import { UrlState } from "../../store/Context";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Button from "../ui/button";
import { Input } from "../ui/input";
import { Card } from "../ui/card";
import { DialogFooter } from "../ui/dialog";
import Error from "./Error";
import * as Yup from "yup";
import QRCode from "react-qrcode-logo";
import useFetch from "../../hooks/useFetch";
import { createUrl } from "../../db/apiUrls";
import { PulseLoader } from "react-spinners";

const CreateLink = () => {
  const { user } = UrlState();
  const navigate = useNavigate();
  const ref = React.useRef(null);

  let [searchParams, setSearchParams] = useSearchParams();
  const longLink = searchParams.get("createNew");

  const [errors, setErrors] = React.useState([]);
  const [formValues, setFormValues] = React.useState({
    title: "",
    longUrl: longLink ? longLink : "",
    customLink: "",
  });

  const schema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    longUrl: Yup.string()
      .url("Invalid long URL")
      .required("Long URL is required"),
    customLink: Yup.string(),
  });

  const handleInputChange = (e) => {
    console.log(e.target.id, e.target.value);
    setFormValues({ ...formValues, [e.target.id]: e.target.value });
  };

  const {
    loading,
    error,
    data,
    fn: createFn,
  } = useFetch(createUrl, { ...formValues, userId: user?.id });

  const createNewLink = async () => {
    setErrors([]);
    try {
      await schema.validate(formValues, { abortEarly: false });
      const canvas = ref.current?.canvasRef.current;
      const blob = await new Promise((resolve) => canvas.toBlob(resolve));
      await createFn(blob);
    } catch (error) {
      const newErrors = {};

      error?.inner?.forEach((err) => {
        newErrors[err.path] = err.message;
      });

      setErrors(newErrors);
    }
  };

  useEffect(() => {
    if (error === null && data) {
      navigate(`/link/${data[0].id}`);
    }
  }, [error, data]);

  return (
    <>
      <Dialog
        defaultOpen={longLink ? true : false}
        onOpenChange={(res) => {
          if (!res) {
            setSearchParams({});
          }
        }}
      >
        <DialogTrigger>Create New Link</DialogTrigger>
        <DialogDescription className="text-center mb-4 hidden sm:block">
          Click to create a new short link
        </DialogDescription>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              Create New Link
            </DialogTitle>
          </DialogHeader>

          {formValues?.longUrl && (
            <QRCode
              value={formValues.longUrl}
              size={250}
              ref={ref}
              bgColor="black"
              fgColor="#36d7b7"
            />
          )}

          <Input
            id="title"
            placeholder="Short Link's title"
            value={formValues.title}
            onChange={handleInputChange}
          />
          {errors.title && <Error message={errors.title} />}
          <Input
            id="longUrl"
            placeholder="Enter your longggggg URL"
            value={formValues.longUrl}
            onChange={handleInputChange}
          />
          {errors.longUrl && <Error message={errors.longUrl} />}
          <div className="flex items-center gap-2">
            <Card className="p-2">capsule.in</Card> /
            <Input
              id="customLink"
              placeholder="Custom Link(optional)"
              value={formValues.customLink}
              onChange={handleInputChange}
            />
          </div>
          {error && <Error message={error.message} />}

          <DialogFooter className="sm:justify-start">
            <Button
              onClick={createNewLink}
              variant="outline"
              disabled={loading}
              type="submit"
            >
              {loading ? <PulseLoader size={10} color="white" /> : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreateLink;
