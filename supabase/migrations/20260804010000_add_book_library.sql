alter table public.toys
  add column if not exists item_type text not null default 'toy',
  add column if not exists book_details jsonb not null default '{}'::jsonb;

update public.toys
set
  item_type = 'book',
  book_details = case
    when book_details = '{}'::jsonb then jsonb_build_object(
      'language', '中英雙語',
      'topics', jsonb_build_array('繪本'),
      'readingMethod', play_idea,
      'currentInterest', '',
      'kidsRead', false
    )
    else book_details
  end
where category = '書本';

comment on column public.toys.item_type is 'toy or book';
comment on column public.toys.book_details is 'Book-only metadata: language, topics, readingMethod, currentInterest, kidsRead';
