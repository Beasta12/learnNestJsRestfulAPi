import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module';
import { UserModule } from './user/user.module';
import { ContactModule } from './contact/contact.module';
import { AddressesModule } from './address/address.module';

@Module({
  imports: [CommonModule, UserModule, ContactModule, AddressesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
