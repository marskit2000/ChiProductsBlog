alter table blogs add column if not exists featured boolean not null default false;

-- Optionally mark a couple of existing posts as featured so the carousel has content:
update blogs set featured = true where id in ('b-001', 'b-002');
