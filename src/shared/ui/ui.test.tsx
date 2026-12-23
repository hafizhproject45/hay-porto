import { render, screen } from '@testing-library/react';
import { Button, ButtonLink } from './Button';
import { Divider } from './Divider';
import { Field } from './Field';
import { Glow } from './Glow';
import { MetaText } from './MetaText';
import { TextLink } from './TextLink';

describe('Button', () => {
  it('default type button dan bisa dinonaktifkan', () => {
    render(<Button disabled>Simpan</Button>);
    const button = screen.getByRole('button', { name: 'Simpan' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toBeDisabled();
  });

  it('ButtonLink adalah tautan dengan tujuan nyata', () => {
    render(
      <ButtonLink href='/cv' variant='secondary'>
        Unduh CV
      </ButtonLink>
    );
    expect(screen.getByRole('link', { name: 'Unduh CV' })).toHaveAttribute(
      'href',
      '/cv'
    );
  });
});

describe('Field', () => {
  it('label terhubung ke input dan error terbaca', () => {
    render(<Field label='Email' name='email' error='Email wajib diisi.' />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Email wajib diisi.');
  });

  it('mendukung textarea dan hint', () => {
    render(
      <Field multiline label='Ringkasan' name='summary' hint='Maks 68ch' />
    );
    const textarea = screen.getByLabelText('Ringkasan');
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea).not.toHaveAttribute('aria-invalid');
    expect(textarea).toHaveAccessibleDescription('Maks 68ch');
  });
});

describe('elemen pendukung', () => {
  it('Glow disembunyikan dari pembaca layar', () => {
    const { container } = render(<Glow variant='halo' />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('MetaText, Divider, TextLink merender elemen semantik', () => {
    render(
      <>
        <MetaText>2026</MetaText>
        <Divider />
        <TextLink href='#kontak'>Kontak</TextLink>
      </>
    );
    expect(screen.getByText('2026').tagName).toBe('SPAN');
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Kontak' })).toHaveAttribute(
      'href',
      '#kontak'
    );
  });
});
