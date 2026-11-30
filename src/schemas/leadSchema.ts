import { z } from 'zod';
import { INDUSTRIA_OPTIONS, TAMANIO_EMPRESA_OPTIONS } from '../config/siteConfig';

export const leadSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, 'Ingresa tu nombre (mínimo 2 caracteres).')
    .max(60, 'El nombre no puede superar los 60 caracteres.'),
  apellido: z
    .string()
    .trim()
    .min(2, 'Ingresa tu apellido (mínimo 2 caracteres).')
    .max(60, 'El apellido no puede superar los 60 caracteres.'),
  email: z
    .string()
    .trim()
    .min(1, 'El email corporativo es obligatorio.')
    .email('Ingresa un formato de email válido (ej. nombre@empresa.com).'),
  telefono: z
    .string()
    .trim()
    .min(1, 'El teléfono de contacto es obligatorio.')
    .regex(
      /^\+?[0-9\s\-()]+$/,
      'Usa solo números, espacios, guiones o el prefijo internacional (+).'
    )
    .refine(
      (val) => {
        const digitsCount = val.replace(/\D/g, '').length;
        return digitsCount >= 7 && digitsCount <= 16;
      },
      {
        message: 'Ingresa un teléfono válido con código de país (ej. +54 9 11 2345-6789).',
      }
    ),
  empresa: z
    .string()
    .trim()
    .min(2, 'Ingresa el nombre de tu empresa u organización.')
    .max(100, 'El nombre de la empresa es demasiado extenso.'),
  industria: z
    .string()
    .refine(
      (val): val is (typeof INDUSTRIA_OPTIONS)[number] =>
        (INDUSTRIA_OPTIONS as readonly string[]).includes(val),
      {
        message: 'Selecciona la industria principal de tu empresa.',
      }
    ),
  tamanio_empresa: z
    .string()
    .refine(
      (val): val is (typeof TAMANIO_EMPRESA_OPTIONS)[number] =>
        (TAMANIO_EMPRESA_OPTIONS as readonly string[]).includes(val),
      {
        message: 'Selecciona el rango de empleados de tu empresa.',
      }
    ),
  mensaje: z
    .string()
    .trim()
    .min(15, 'Detalla brevemente el proceso a automatizar (mínimo 15 caracteres).')
    .max(1500, 'El mensaje no puede exceder los 1500 caracteres.'),
});

export type LeadFormInput = z.input<typeof leadSchema>;
export type LeadFormValues = z.output<typeof leadSchema>;
