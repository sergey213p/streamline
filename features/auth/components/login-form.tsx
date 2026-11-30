"use client";

import { useState } from "react";

import { Button, Form, Input, InputGroup, Label, TextField } from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";

export function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <Form className="flex w-full max-w-sm flex-col gap-4">
      <TextField name="username">
        <Label>Имя пользователя</Label>
        <Input placeholder="Введите имя пользователя" />
      </TextField>

      <TextField name="password">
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
      </TextField>

      <Button fullWidth type="submit">
        Войти
      </Button>
    </Form>
  );
}
