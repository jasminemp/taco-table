class CreateFriends < ActiveRecord::Migration[8.1]
  def change
    create_table :friends do |t|
      t.string :name

      t.timestamps
    end
  end
end
