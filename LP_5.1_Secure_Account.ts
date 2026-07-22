class UserAccount {
  public username: string;
  private password: string;

  constructor(username: string, password: string) {
    this.username = username;
    this.password = password;
  }

  changePassword(oldPass: string, newPass: string): void {
    if (oldPass === this.password) {
      this.password = newPass;
      console.log("Password changed successfully.");
    } else {
      console.log("Incorrect old password.");
    }
  }
}

const user = new UserAccount("admin", "123456");

user.changePassword("111111", "abcdef");
user.changePassword("123456", "abcdef");
user.changePassword("abcdef", "newpass");