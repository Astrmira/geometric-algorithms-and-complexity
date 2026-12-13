module

public import EpsNetsAnalysis.Transversals.UniformCover.Basic

@[expose] public section

namespace EpsNets3D.Transversals.Uniform
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} {S T : Finset I} {k v r : ℕ} {g w : I → ℝ} {Y : I → I → ℝ}

variable [Fintype I] {n u x y p q : ℝ} {i : I}

def off (Y : I → I → ℝ) (i : I) := ∑ j ∈ univ.erase i,Y i j

theorem bounds_at (e : 2 ≤ k) (c : k < Fintype.card I) (f : SA (Complete I k) w Y) (i : I) :
    ((Fintype.card I:ℝ)-1)*w i ≤ k * off Y i ∧
    ((Fintype.card I:ℝ)-1)*(1-w i) ≤ (k-1:ℝ) * ((∑ j,w j)-w i-off Y i) := by
  have m : i ∈ (univ : Finset I) := mem_univ _
  have a : (0 : ℕ) < Fintype.card I := by omega
  have b : k ≤ (univ.erase i).card := by rw [card_erase_of_mem m,card_univ];omega
  constructor
  · have t := average (Y i) b (a:=w i) (fun T _ l => by simpa only [mass] using f.inc i ⟨T,l⟩)
    rw [card_erase_of_mem m,card_univ,Nat.cast_sub a,Nat.cast_one] at t
    exact t
  have u (T : Finset I) (s : T ⊆ univ.erase i) (l : T.card=k-1) :
      1-w i ≤ ∑ j ∈ T,(w j - Y i j) := by
    have r : i ∉ T := fun h => (mem_erase.mp (s h)).1 rfl
    have h := f.exc i ⟨insert i T,by rw [card_insert_of_notMem r,l];omega⟩
    rw [mass] at h
    simpa only [sum_insert r,f.diag,sub_self,zero_add] using h
  have t := average (fun j => w j-Y i j) ((Nat.sub_le k 1).trans b) u
  rw [card_erase_of_mem m,card_univ,Nat.cast_sub a,Nat.cast_one,Nat.cast_sub (by omega : 1 ≤ k),
    Nat.cast_one,sum_sub_distrib,sum_erase_eq_sub m] at t
  exact t

theorem bounds (e : 2 ≤ k) (c : k < Fintype.card I) (f : SA (Complete I k) w Y)
    (a : (Fintype.card I:ℝ)=n) (b : (∑ i,w i)=x) (d : (∑ i,off Y i)=y) :
    (n-1)*x ≤ k * y ∧ (n-1)*(n-x) ≤ ((k:ℝ)-1)*((n-1)*x-y) := by
  have g := sum_le_sum (s:=(univ:Finset I)) (fun i _ => (bounds_at e c f i).1)
  have h := sum_le_sum (s:=(univ:Finset I)) (fun i _ => (bounds_at e c f i).2)
  simp only [←mul_sum,sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul,a,b,d] at g h
  exact ⟨g,by linarith⟩

theorem variance (f : SA (Complete I k) w Y) (g : PSD w Y) :
    (∑ i,w i)^2 ≤ (∑ i,w i)+(∑ i,off Y i) := by
  have h := g (fun _ => 1)
  simp only [lin,quad,mul_one,one_mul] at h
  exact h.trans_eq (by
    rw [←sum_add_distrib]
    exact sum_congr rfl fun i _ => by rw [←f.diag i,off,add_sum_erase _ _ (mem_univ _)])

end
end EpsNets3D.Transversals.Uniform
