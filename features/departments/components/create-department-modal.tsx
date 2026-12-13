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
  Label,
  Modal,
  TextField,
} from "@heroui/react";
import { Plus } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { createDepartment } from "@/features/departments/actions";
import { departmentSchema, type CreateDepartmentValues } from "@/features/departments/schemas";

export function CreateDepartmentModal() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CreateDepartmentValues>({
    resolver: zodResolver(departmentSchema),
    defaultValues: { name: "" },
  });

  const close = () => {
    setIsOpen(false);
    setFormError(null);
    reset();
  };

  const onSubmit = async (values: CreateDepartmentValues) => {
    setFormError(null);

    const result = await createDepartment(values);

    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    close();
    router.refresh();
  };

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>
        <Plus className="size-4" />
        Создать отдел
      </Button>

      <Modal.Backdrop isOpen={isOpen} onOpenChange={(open) => (open ? setIsOpen(true) : close())}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[420px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Создание отдела</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <Form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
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
                  name="name"
                  render={({ field, fieldState }) => (
                    <TextField
                      isInvalid={fieldState.invalid}
                      name={field.name}
                      value={field.value}
                      onBlur={field.onBlur}
                      onChange={field.onChange}
                    >
                      <Label>Название отдела</Label>
                      <Input autoFocus placeholder="Введите название отдела" />
                      <FieldError>{fieldState.error?.message}</FieldError>
                    </TextField>
                  )}
                />

                <div className="flex justify-end gap-3">
                  <Button type="button" variant="secondary" onPress={close}>
                    Отмена
                  </Button>
                  <Button isPending={isSubmitting} type="submit">
                    Сохранить
                  </Button>
                </div>
              </Form>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </>
  );
}
