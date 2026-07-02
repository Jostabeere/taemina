import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AvatarComponent } from 'src/app/components/avatar/avatar.component';
import { PageContentHeaderComponent } from 'src/app/components/header/page-content-header/page-content-header.component';
import { Character } from 'src/app/models/character/Character';
import { CharacterService } from 'src/app/service/CharacterService';
import { CharacterToMagicSubjectService } from 'src/app/service/CharacterToMagicSubjectService';

@Component({
  selector: 'app-teachers',
  imports: [
    PageContentHeaderComponent,
    MatTooltipModule,
    MatCardModule,
    AvatarComponent,
  ],
  templateUrl: './teachers.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './teachers.component.scss',
})
export class TeachersComponent implements OnInit {
  teachers: Character[] = [];
  teacherMagicSubjects: Map<string, string[]> = new Map();

  constructor(
    private characterService: CharacterService,
    private characterToMagicSubjectService: CharacterToMagicSubjectService,
  ) {}

  async ngOnInit(): Promise<void> {
    const characters = await this.characterService.getAllCharacters();
    this.teachers = characters.filter((c) => c.isTeacher);

    for (const teacher of this.teachers) {
      const subjects =
        await this.characterToMagicSubjectService.getMagicSubjectsByCharacterType(
          teacher.characterType.toString(),
        );
      this.teacherMagicSubjects.set(teacher.characterType.toString(), subjects);
    }
  }
}
