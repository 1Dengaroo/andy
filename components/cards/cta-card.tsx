'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '../ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import { socialLinks } from '@/lib/data';
import { Mail, Send, MessageSquare, CircleCheck, ArrowRight } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(1, 'Message is required')
});

type ContactForm = z.infer<typeof contactSchema>;

function CTACard() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  });

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#message_direct') setDialogOpen(true);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  const onSubmit = async (data: ContactForm) => {
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/mvzworyr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setStatus('sent');
        reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Card className="cta-card flex h-full w-full flex-col justify-between gap-4 !border-accent-primary/20 bg-accent-primary p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div>
            <p className="heading-serif text-lg font-semibold text-cta-fg">Reach out</p>
            <p className="mt-0.5 text-xs text-cta-fg-muted">
              Messages reach me directly &mdash; I&apos;ll get back to you.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button
                ref={triggerRef}
                variant="outline"
                className="group/cta rounded-sm border-cta-btn-border bg-cta-btn text-cta-fg backdrop-blur-sm hover:bg-cta-btn-hover hover:text-cta-fg"
              >
                Get in Touch
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" regionLabel="Contact options">
              <DropdownMenuItem asChild>
                <a href="mailto:andydeng0224@gmail.com?subject=Let's%20Work%20Together">
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setDialogOpen(true)}>
                <MessageSquare className="h-4 w-4" />
                Message Directly
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="flex gap-0.5">
            <TooltipProvider>
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Tooltip key={link.label}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        asChild
                        className="h-8 w-8 text-cta-fg-subtle transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-btn-hover hover:text-cta-fg active:translate-y-0"
                      >
                        <Link
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.label}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{link.label}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </TooltipProvider>
          </div>
        </div>
      </Card>

      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open)
            setTimeout(() => {
              setStatus('idle');
              reset();
            }, 200);
        }}
      >
        <DialogContent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            triggerRef.current?.focus();
          }}
        >
          {status === 'sent' ? (
            <div className="flex flex-col items-center gap-4 py-6">
              <VisuallyHidden.Root>
                <DialogTitle>Message Sent</DialogTitle>
              </VisuallyHidden.Root>
              <CircleCheck className="h-10 w-10 text-accent-primary" />
              <div className="text-center">
                <p className="text-sm font-medium text-card-foreground">Message sent!</p>
                <p className="mt-1 text-xs text-muted-foreground">I&apos;ll be in touch soon.</p>
              </div>
              <Button variant="outline" size="sm" autoFocus onClick={() => setDialogOpen(false)}>
                Close
              </Button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="text-card-foreground">Send a Message</DialogTitle>
                <DialogDescription>I&apos;ll get back to you as soon as I can.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2.5">
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label htmlFor="contact-name" className="sr-only">
                      Name
                    </label>
                    <Input id="contact-name" placeholder="Name" {...register('name')} />
                    {errors.name && (
                      <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="flex-1">
                    <label htmlFor="contact-email" className="sr-only">
                      Email
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="Email"
                      {...register('email')}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    placeholder="Message"
                    rows={3}
                    {...register('message')}
                    className="resize-y rounded-sm"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
                  )}
                </div>
                <Button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-1 w-full rounded-sm bg-accent-primary text-on-accent hover:bg-accent-primary/90"
                >
                  <Send className="h-3.5 w-3.5" />
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </Button>
                {status === 'error' && (
                  <p className="text-center text-sm text-destructive">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default CTACard;
