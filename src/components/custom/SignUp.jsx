import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "../ui/input";
import Button from "../ui/button";
import { PulseLoader } from "react-spinners";
import Error from "./Error";
import * as Yup from "yup";
import useFetch from "../../hooks/useFetch";
import { signup } from "../../db/apiAuth";
import { useNavigate, useSearchParams } from "react-router-dom";
import { UrlState } from "../../store/Context";

const SignUp = () => {
  const [errors, setErrors] = React.useState([]);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
    profile_picture: null,
  });
  const navigate = useNavigate();
  let [searchParams] = useSearchParams();
  const longLink = searchParams.get("createNew");

  const handleInputChange = (e) => {
    e.preventDefault();
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const { data, loading, error, fn: fnSignup } = useFetch(signup, formData);
  const { fetchUser } = UrlState();

  React.useEffect(() => {
    if (error === null && data) {
      navigate(`/dashboard?${longLink ? `createNew=${longLink}` : ""}`);
      fetchUser();
    }
  }, [data, error]);

  const handleSignup = async () => {
    setErrors([]);
    try {
      const schema = Yup.object().shape({
        name: Yup.string().required("Name is required"),
        email: Yup.string()
          .email("Invalid email")
          .required("Email is required"),
        password: Yup.string()
          .min(6, "Password must be at least 6 characters")
          .required("Password is required"),
        profile_picture: Yup.mixed().required("Profile picture is required"),
      });

      await schema.validate(formData, { abortEarly: false });
      // API Call for signup
      await fnSignup();
    } catch (error) {
      const newErrors = {};

      error?.inner.forEach((err) => {
        newErrors[err.path] = err.message;
      });
      setErrors(newErrors);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>
          Enter your details to create a new account.
        </CardDescription>
        {error && <Error message={error.message} />}
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="space-y-1">
          <Input
            type="text"
            placeholder="Enter your name"
            name="name"
            onChange={handleInputChange}
          />
          {errors.name && <Error message={errors.name} />}
        </div>
        <div className="space-y-1">
          <Input
            type="email"
            placeholder="Enter your email"
            name="email"
            onChange={handleInputChange}
          />
          {errors.email && <Error message={errors.email} />}
        </div>
        <div className="space-y-1">
          <Input
            type="password"
            placeholder="Enter your password"
            name="password"
            onChange={handleInputChange}
          />
          {errors.password && <Error message={errors.password} />}
        </div>
        <div className="space-y-1">
          <Input
            type="file"
            accept="image/*"
            name="profile_picture"
            onChange={handleInputChange}
          />
          {errors.profile_picture && <Error message={errors.profile_picture} />}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full cursor-pointer" onClick={handleSignup}>
          {loading ? <PulseLoader size={10} color="#36d7b7" /> : "Sign Up"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SignUp;
