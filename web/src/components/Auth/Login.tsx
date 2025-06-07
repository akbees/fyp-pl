import { Box, Button, Card, colors, TextField, Typography } from "@mui/material";
import Container from "@mui/material/Container";
import StyledLink from "../../theme/StyledLink";
import { ChangeEvent, FormEvent, useContext, useState } from "react";
import * as YupFormValidator from "yup";
import UserService, { UserLoginCredential } from "../../service/UserService";
import { LoaderContext } from "../../service/LoaderProvider";
import { useNavigate } from "react-router";

type LoginFormErrorType = {
  username: { error: boolean; message: string };
  password: { error: boolean; message: string };
  form: { error: boolean; message: string };
};

const Login = () => {
  const { switchLoader } = useContext(LoaderContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState<UserLoginCredential>({
    username: "admin@mailto.com",
    password: "secretKey",
  });
  const [formError, setFormError] = useState<LoginFormErrorType>({
    username: { error: false, message: "" },
    password: { error: false, message: "" },
    form: { error: false, message: "" },
  });

  const loginValidationSchema = YupFormValidator.object({
    username: YupFormValidator.string()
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

  // called when login form is submitted
  const formSubmitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // validating the form input
    const validCredentials = await loginValidationSchema
      .validate(formData, { abortEarly: false })
      .catch((errors) => {
        errors.inner.forEach((error: any) => {
          const newError = { error: true, message: error.message };
          setFormError((prev) => ({ ...prev, [error.path]: newError }));
        });
      });

    if (validCredentials == undefined) {
      return;
    }

    switchLoader(true);

    // sent login credential to user service
    UserService.userLogin(validCredentials)
      .then((response) => {
        if (!response.status) {
          setFormError((prev) => ({
            ...prev,
            form: { error: true, message: response.message },
          }));
        }
        if (response.status) {
          localStorage.setItem("jwt_token", response.data.token);
          setTimeout(() => {
            switchLoader(false), 4000;
          });
          navigate("/");
        }
      })
      .catch((error) => {
        if (error.status == "401") {
          setFormError((prev) => ({
            ...prev,
            form: { error: true, message: "Invalid credentials" },
          }));
        }
      });

    setTimeout(() => {
      switchLoader(false);
    }, 4000);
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
            {formError.form.error ? (
              <Box sx={{ backgroundColor: "error.main", borderRadius: 8 }}>
                <Typography
                  variant="body1"
                  sx={{ color: "#141414", textAlign: "center", fontWeight: "bold" }}
                >
                  {formError.form.message}
                </Typography>
              </Box>
            ) : null}

            <TextField
              label="Email"
              variant="outlined"
              type="text"
              name="username"
              value={formData.username}
              error={formError.username.error}
              helperText={formError.username?.message}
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
