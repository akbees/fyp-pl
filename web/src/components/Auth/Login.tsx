import { Box, Button, Card, TextField, Typography } from "@mui/material";
import Container from "@mui/material/Container";
import StyledLink from "../../theme/StyledLink";
import { ChangeEvent, FormEvent, useState } from "react";
import * as YupFormValidator from "yup";

type LoginFormDataType = {
  email: string;
  password: string;
};

type LoginFormErrorType = {
  email: { error: boolean; message: string };
  password: { error: boolean; message: string };
};

const Login = () => {
  const [formData, setFormData] = useState<LoginFormDataType>({
    email: "",
    password: "",
  });
  const [formError, setFormError] = useState<LoginFormErrorType>({
    email: { error: false, message: "" },
    password: { error: false, message: "" },
  });

  const loginValidationSchema = YupFormValidator.object({
    email: YupFormValidator.string()
      .required("Email is required")
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email"),
    password: YupFormValidator.string()
      .required("Password is required")
      .min(6, "password should have at least 6 characters"),
  });

  // update form states on change
  const formDataHandler = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const formSubmitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validCredentials = await loginValidationSchema
      .validate(formData, { abortEarly: false })
      .catch((errors) => {
        errors.inner.forEach((error: any) => {
          const newError = { error: true, message: error.message };
          setFormError((prev) => ({ ...prev, [error.path]: newError }));
        });
      });

    if (validCredentials != null) {
      console.log(validCredentials);
    }
  };

  return (
    <>
      <Container sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <Box component="form" onSubmit={(event) => formSubmitHandler(event)} autoComplete="off">
          <Card
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: "400px",
              paddingY: "20px",
              paddingX: "15px",
              backgroundColor: "background.alternate",
            }}
          >
            <Typography variant="h4" align="center">
              Login
            </Typography>

            <TextField
              label="Email"
              variant="outlined"
              type="text"
              name="email"
              value={formData.email}
              error={formError.email.error}
              helperText={formError.email?.message}
              onChange={(event) => formDataHandler(event)}
            />

            <TextField
              label="Password"
              variant="outlined"
              type="password"
              name="password"
              value={formData.password}
              error={formError.password.error}
              helperText={formError.password?.message}
              onChange={(event) => formDataHandler(event)}
              autoComplete="off"
            />

            <Button type="submit" variant="contained" color="primary">
              Login
            </Button>

            <Box sx={{ display: "block" }}>
              <Typography variant="body2">
                {"Don't have an account? "} <StyledLink to="/signup">Sign up</StyledLink>
                {" instead!"}
              </Typography>
              <StyledLink to="/reset-password">Forget password?</StyledLink>
            </Box>
          </Card>
        </Box>
      </Container>
    </>
  );
};

export default Login;
