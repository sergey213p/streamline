"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Button,
  FieldError,
  Form,
  Input,
  InputGroup,
  Label,
  TextField,
} from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { authClient } from "@/features/auth/auth-client";
import { loginSchema, type LoginValues } from "@/features/auth/schemas";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  INVALID_USERNAME_OR_PASSWORD: "Неверное имя пользователя или пароль",
  INVALID_EMAIL_OR_PASSWORD: "Неверное имя пользователя или пароль",
  USER_BANNED: "Учётная запись заблокирована",
  INVALID_USERNAME: "Недопустимое имя пользователя",
};

export function LoginForm() {
  const router = useRouter();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = async (values: LoginValues) => {
    setFormError(null);

    const { data, error } = await authClient.signIn.username({
      username: values.username,
      password: values.password,
    });

    if (error) {
      setFormError(
        (error.code && AUTH_ERROR_MESSAGES[error.code]) ??
          "Не удалось войти. Проверьте данные и попробуйте снова",
      );
      return;
    }

    router.push(data?.user.role === "admin" ? "/settings" : "/board");
    router.refresh();
  };

  return (
    <Form className="flex w-full max-w-sm flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
      {formError ? (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{formError}</Alert.Description>
          </Alert.Content>
        </Alert>
      ) : null}

      <Controller
        control={control}
        name="username"
        render={({ field, fieldState }) => (
          <TextField
            isInvalid={fieldState.invalid}
            name={field.name}
            value={field.value}
            onBlur={field.onBlur}
            onChange={field.onChange}
          >
            <Label>Имя пользователя</Label>
            <Input placeholder="Введите имя пользователя" />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <TextField
            isInvalid={fieldState.invalid}
            name={field.name}
            value={field.value}
            onBlur={field.onBlur}
            onChange={field.onChange}
          >
            <Label>Пароль</Label>
            <InputGroup>
              <InputGroup.Input
                placeholder="Введите пароль"
                type={isPasswordVisible ? "text" : "password"}
              />
              <InputGroup.Suffix className="pe-0">
                <Button
                  isIconOnly
                  aria-label={isPasswordVisible ? "Скрыть пароль" : "Показать пароль"}
                  size="sm"
                  type="button"
                  variant="ghost"
                  onPress={() => setIsPasswordVisible((prev) => !prev)}
                >
                  {isPasswordVisible ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </Button>
              </InputGroup.Suffix>
            </InputGroup>
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
      />

      <Button fullWidth isPending={isSubmitting} type="submit">
        Войти
      </Button>
    </Form>
  );
}
