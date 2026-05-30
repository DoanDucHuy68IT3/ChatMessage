import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatManyToMany } from './chat-many-to-many';

describe('ChatManyToMany', () => {
  let component: ChatManyToMany;
  let fixture: ComponentFixture<ChatManyToMany>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatManyToMany]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChatManyToMany);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
