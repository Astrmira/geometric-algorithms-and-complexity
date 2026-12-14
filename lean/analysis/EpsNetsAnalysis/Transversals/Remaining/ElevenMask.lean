module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenFace

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} {f : ℕ → I} {A B C i j m k n : ℕ}

-- 用十一位小端编码表示子集。超出当前前缀的位不会选入任何点。
def bit (i : ℕ) := Nat.shiftLeft 1 i

def pick (n A : ℕ) := (range n).filter fun i => A.testBit i
def sel (f : ℕ → I) (A : ℕ) := (pick 11 A).image f

def weight (A : ℕ) : ℕ → ℕ
  | 0 => 0
  | k+1 => Nat.add (weight A k) (A.testBit k).toNat

def OneTo (f : ℕ → I) (n : ℕ) :=
  ∀ i j, i < n → j < n → f i = f j → i = j

theorem OneTo.mono (u : OneTo f n) (h : m ≤ n) : OneTo f m :=
  fun i j hi hj => u i j (hi.trans_le h) (hj.trans_le h)

@[simp] theorem mem_pick : i ∈ pick n A ↔ i < n ∧ A.testBit i = true := by simp [pick]
@[simp] theorem mem_sel {x : I} : x ∈ sel f A ↔ ∃ i, (i < 11 ∧ A.testBit i = true) ∧ f i = x := by
  simp [sel]
theorem OneTo.mem (u : OneTo f 11) (lo : i < 11) :
    f i ∈ sel f A ↔ A.testBit i = true := by
  rw [mem_sel]
  constructor
  · rintro ⟨j,⟨hj,b⟩,r⟩
    exact u j i hj lo r ▸ b
  exact fun h => ⟨i,⟨lo,h⟩,rfl⟩

theorem one_bit (i j : ℕ) : (bit i).testBit j = decide (j = i) := by
  change (1 <<< i : ℕ).testBit j = _
  rw [Nat.shiftLeft_eq,one_mul]
  by_cases e : j = i
  · subst j;simp
  rw [Nat.testBit_two_pow_of_ne (Ne.symm e)]
  simp [e]

theorem pick_bit (h : i < n) : pick n (bit i) = {i} := by
  ext j
  simp only [mem_pick,one_bit,decide_eq_true_eq,mem_singleton]
  exact ⟨And.right,fun e => ⟨e.symm ▸ h,e⟩⟩

theorem pick_or (n A B : ℕ) : pick n (Nat.lor A B) = pick n A ∪ pick n B := by
  ext i
  change i ∈ pick n (A ||| B) ↔ _
  simp only [mem_pick,Nat.testBit_or,Bool.or_eq_true,mem_union]
  tauto

theorem sel_bit (f : ℕ → I) (h : i < 11) : sel f (bit i) = {f i} := by
  rw [sel,pick_bit h,image_singleton]

theorem sel_or (f : ℕ → I) (A B : ℕ) : sel f (Nat.lor A B) = sel f A ∪ sel f B := by
  unfold sel
  rw [pick_or,image_union]

theorem sel_put (f : ℕ → I) (h : i < 11) (A : ℕ) :
    sel f (Nat.lor (bit i) A) = insert (f i) (sel f A) := by
  rw [sel_or,sel_bit _ h,singleton_union]

theorem pick_card (n A : ℕ) : (pick n A).card = weight A n := by
  induction n with
  | zero => simp [pick,weight]
  | succ n ih =>
    have nin : n ∉ pick n A := by simp
    by_cases b : A.testBit n
    · have p : pick (n+1) A = insert n (pick n A) := by
        simp [pick,range_add_one,filter_insert,b]
      rw [p,card_insert_of_notMem nin,ih,weight,b];rfl
    have p : pick (n+1) A = pick n A := by simp [pick,range_add_one,filter_insert,b]
    rw [p,ih,weight,Bool.eq_false_iff.mpr b];rfl

theorem OneTo.card (u : OneTo f 11) (A : ℕ) : (sel f A).card = weight A 11 := by
  rw [sel,card_image_of_injOn (fun i hi j hj =>
    u i j (mem_pick.mp hi).1 (mem_pick.mp hj).1),pick_card]

end
end EpsNets3D.Transversals.Eleven
