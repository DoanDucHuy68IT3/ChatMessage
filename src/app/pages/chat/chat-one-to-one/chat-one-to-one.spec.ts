import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatOneToOne } from './chat-one-to-one';

describe('ChatOneToOne', () => {
  let component: ChatOneToOne;
  let fixture: ComponentFixture<ChatOneToOne>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatOneToOne]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChatOneToOne);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
