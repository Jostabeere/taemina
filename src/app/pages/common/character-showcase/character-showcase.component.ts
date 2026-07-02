import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatCardContent, MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute } from '@angular/router';
import { AvatarCardComponent } from 'src/app/components/cards/avatar-card/avatar-card.component';
import { CardComponent } from 'src/app/components/cards/card/card.component';
import { DescriptionCardComponent } from 'src/app/components/cards/description-card/description-card.component';
import { ListCardComponent } from 'src/app/components/cards/list-card/list-card.component';
import { LooksCardComponent } from 'src/app/components/cards/looks-card/looks-card.component';
import { PersonalityCardComponent } from 'src/app/components/cards/personality-card/personality-card.component';
import { SkillCardComponent } from 'src/app/components/cards/skill-card/skill-card.component';
import { TraitsCardComponent } from 'src/app/components/cards/traits-card/traits-card.component';
import { LoveInterestComponent } from 'src/app/components/love-interest/love-interest.component';
import { Character } from 'src/app/models/character/Character';
import { Meaning } from 'src/app/models/character/Meaning';
import { Specialization } from 'src/app/models/Specialization';
import { Trait } from 'src/app/models/character/Trait';
import { CharacterService } from 'src/app/service/CharacterService';
import { CharacterToMagicSubjectService } from 'src/app/service/CharacterToMagicSubjectService';
import { MagicService } from 'src/app/service/MagicService';
import { MeaningService } from 'src/app/service/MeaningService';
import { TraitsService } from 'src/app/service/TraitsService';
import { LooksService } from 'src/app/service/LooksService';
import { PetsService } from 'src/app/service/PetsService';
import { LoveInterestsService } from 'src/app/service/LoveInterestsService';
import { Looks } from 'src/app/models/character/Looks';
import { Pet } from 'src/app/models/animal/Pet';
import { LoveInterest } from 'src/app/models/character/LoveInterest';

@Component({
  selector: 'app-character-showcase',
  templateUrl: './character-showcase.component.html',
  styleUrls: ['./character-showcase.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    AvatarCardComponent,
    LoveInterestComponent,
    CardComponent,
    ListCardComponent,
    SkillCardComponent,
    LooksCardComponent,
    TraitsCardComponent,
    PersonalityCardComponent,
    DescriptionCardComponent,
    MatIcon,
    MatCardContent,
    MatCardModule,
  ],
})
export class CharacterShowcaseComponent implements OnInit {
  characterTypeString: string | null = '';
  character: Character | undefined;
  specialization: Specialization | undefined;
  magicIcon: string = '';
  magicSubjects: string[] = [];
  meanings: Meaning[] = [];
  traits: Trait[] = [];
  looks: Looks | undefined;
  pets: Pet[] = [];
  loveInterests: LoveInterest[] = [];

  constructor(
    private route: ActivatedRoute,
    private characterService: CharacterService,
    private magicService: MagicService,
    private characterToMagicSubjectService: CharacterToMagicSubjectService,
    private meaningService: MeaningService,
    private traitsService: TraitsService,
    private looksService: LooksService,
    private petsService: PetsService,
    private loveInterestsService: LoveInterestsService,
  ) {}

  async ngOnInit(): Promise<void> {
    this.characterTypeString =
      this.route.snapshot.paramMap.get('characterType');
    if (this.characterTypeString) {
      this.character = await this.characterService.getCharacterByCharacterType(
        this.characterTypeString,
      );
    }

    if (this.character) {
      this.magicIcon = await this.magicService.getMagicIconByCharacter(
        this.character,
      );
      this.specialization = await this.magicService.getSpecialization(
        this.character,
      );
      this.magicSubjects =
        await this.characterToMagicSubjectService.getMagicSubjectsByCharacterType(
          this.character.characterType.toString(),
        );
      this.meanings = await this.meaningService.getMeaningsByCharacterType(
        this.character.characterType.toString(),
      );
      this.traits = await this.traitsService.getTraitsByCharacterType(
        this.character.characterType.toString(),
      );
      this.looks = await this.looksService.getLooksByCharacterType(
        this.character.characterType.toString(),
      );
      this.pets = await this.petsService.getPetsByCharacterType(
        this.character.characterType.toString(),
      );
      this.loveInterests =
        await this.loveInterestsService.getLoveInterestsByCharacterType(
          this.character.characterType.toString(),
        );
    }
  }

  getCharacterTitle(): string {
    if (this.character) {
      const firstName = this.character.name;
      const middleName = this.character.specialName
        ? "'" + this.character.specialName + "'"
        : '';
      const lastName = this.character.lastName;

      return firstName + ' ' + middleName + ' ' + lastName;
    }
    return '';
  }

  getCharacterSubtitles(): string[] {
    const subtitles: string[] = [];
    this.meanings.forEach((meaning) => {
      subtitles.push(
        meaning.property +
          ' (' +
          meaning.language +
          '): "' +
          meaning.translation +
          '"',
      );
    });
    return subtitles;
  }
}
