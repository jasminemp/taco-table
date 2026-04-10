class FriendsController < ApplicationController
  before_action :set_friend, only: %i[ show edit update destroy ]
  before_action :set_friend, only: %i[ show edit update destroy pick ]

  def index
    @friends = Friend.all
  end

  def show
  end

  def new
    @friend = Friend.new
  end

  def create 
    @friend = Friend.new(friend_params)
    if @friend.save
      redirect_to @friend
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit
  end

  def update
    if @friend.update(friend_params)
      redirect_to @friend
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @friend.destroy
    redirect_to friends_path
  end

  def eligible
    @friends = Friend.all
  end

  private
    def set_friend
      @friend = Friend.find(params[:id])
    end
  
    def friend_params
      params.require(:friend).permit(:name)
    end
end
