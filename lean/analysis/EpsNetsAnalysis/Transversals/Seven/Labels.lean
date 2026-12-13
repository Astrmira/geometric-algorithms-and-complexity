module

public import EpsNetsAnalysis.Transversals.Seven.Table

@[expose] public section

namespace EpsNets3D.Transversals.Rank.Seven
noncomputable section
open scoped Classical
open Finset


open Nav
variable {d t n m : ℕ} {i j : Fin 7} {a b c : ℤ}


def tag (u : Fin n) : Fin 7 := ⟨u.val%7,by omega⟩
def offset (u : Fin n) : ℤ := (u.val/7:ℕ)+1

theorem offsets (u : Fin n) : 0 ≤ offset u ∧ offset u ≤ (n/7:ℕ)+1 := by
  unfold offset
  omega

theorem tags {u v : Fin n} (e : tag u=tag v) (h : offset u=offset v) : u=v := by
  have l := congrArg Fin.val e
  change u.val%7=v.val%7 at l
  unfold offset at h
  exact Fin.ext (by omega)

def number (p : 7*m ≤ n) (i : Fin 7) (u : Fin m) : Fin n := ⟨7*u.val+i.val,by omega⟩

@[simp] theorem tag_number (p : 7*m ≤ n) (i : Fin 7) (u : Fin m) :
    tag (number p i u)=i := Fin.ext (show (7*u.val+i.val)%7=i.val by omega)

theorem onto (p : 7 ≤ n) (i : Fin 7) : ∃ u : Fin n,tag u=i :=
  ⟨number (m:=1) p i 0,tag_number ..⟩

def portions (p : 7*m ≤ n) : Portions (@tag n) m (fun _ => 1) :=
  Portions.fromTags (fun i u _ => number p i u) (fun i u _ => tag_number ..) (by
    intro i b c j w g
    have r := congrArg Fin.val g
    change 7*b.val+i.val=7*c.val+i.val at r
    exact ⟨Fin.ext (by omega),Subsingleton.elim ..⟩)

def layers {W : Fin n → Fin n → Prop} (p : 7*m ≤ n) (e : Expansion R W tag) :
    Slots W m 7 3 := by
  have a : (∑ _i : Fin 7,1:ℕ)=7 := by simp
  have u := (portions p).divide e (D:=3) (fun j => by simp [rows])
  simpa only [a] using u

end
end EpsNets3D.Transversals.Rank.Seven
