module

public import EpsNetsAnalysis.Transversals.Matching.Flow

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {A F : Graph I} {a b c i j k s t x y z : I}

namespace Matching

variable {M N : Matching A} {l : List I}

def give (M : Matching A) (F : Graph I) (x : I) := (F.adj x).card * M.w F x

def bill (M : Matching A) (F : Graph I) (x : I) :=
  (if M.p x = x then 0 else (F.adj x).card) + M.u F x

def bit (M : Matching A) (x : I) : ℕ := if M.p x = x then 0 else 1

def Charge (M : Matching A) (F : Graph I) (x y : I) : Prop :=
  4*(M.bill F x+M.bill F y)+M.incoming F x+M.incoming F y ≤
    20*(M.bit x+M.bit y)+M.give F x+M.give F y

theorem Charge.flip (h : M.Charge F x y) : M.Charge F y x := by
  unfold Charge at *
  omega

theorem Tip.cost (h : M.Tip F y) (C : Compare M F) (d : ∀ i, (F.adj i).card ≤ 4) :
    M.Charge F (M.p y) y := by
  have v := h.busy C
  have f := h.pos
  have l := C.limit (M.p y)
  have a := d (M.p y)
  have b := d y
  unfold Charge
  simp only [bill,bit,ite_eq_right v,ite_eq_right (opposite v),h.nil,C.zero f]
  by_cases e : M.Heavy F y
  · have r : M.give F y = (F.adj y).card*2 := by rw [give,w,ite_eq_left e]
    rw [r]
    omega
  have u1 : M.u F (M.p y) = 1 := by unfold Heavy at e;omega
  by_cases m : 2 ≤ (M.support F (M.p y)).card
  · have ht : M.Boost F y := ⟨h.nil,u1,m⟩
    have r : M.give F y = (F.adj y).card := by rw [give,w,ite_eq_right e,ite_eq_left ht,mul_one]
    rw [r]
    omega
  have g := C.sharp (M.p y)
  omega

theorem Compare.charge (C : Compare M F) (d : ∀ i, (F.adj i).card ≤ 4)
    (x : I) : M.Charge F x (M.p x) := by
  by_cases e : M.p x = x
  · rw [e]
    simp [Charge,bill,bit,e,C.lonely e,C.exposed e]
  by_cases a : M.u F x = 0
  · by_cases b : M.u F (M.p x) = 0
    · have q : M.Quiet F x := ⟨e,a,b⟩
      have z := q.balance C d
      have dx := d x
      have dy := d (M.p x)
      unfold Charge
      simp only [bill,bit,ite_eq_right e,ite_eq_right (opposite e),a,b]
      omega
    exact (Tip.cost ⟨a,Nat.pos_of_ne_zero b⟩ C d).flip
  by_cases b : M.u F (M.p x) = 0
  · have q : M.Tip F (M.p x) := ⟨b,by rw [back]; exact Nat.pos_of_ne_zero a⟩
    simpa using q.cost C d
  have h := mt (C.other (x:=x)) b
  have f : ¬ 2 ≤ M.u F (M.p x) := fun t => a (by simpa using C.other t)
  have s := C.zero (Nat.pos_of_ne_zero b)
  have t : M.incoming F (M.p x) = 0 := C.zero (by rw [back];exact Nat.pos_of_ne_zero a)
  have dx := d x
  have dy := d (M.p x)
  unfold Charge
  simp only [bill,bit,ite_eq_right e,ite_eq_right (opposite e),s,t]
  omega
end Matching

end
end EpsNets3D.Transversals.NetGraph
