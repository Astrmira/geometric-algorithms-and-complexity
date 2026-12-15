module

public import Init

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
abbrev Assignment := Nat → Prop

-- 第 i 个变量的正、负文字分别使用第 2i 和 2i+1 位。
def Holds (a : Assignment) (c : Nat) : Prop :=
  ∃ i, (c.testBit (2*i) = true ∧ a i) ∨ (c.testBit (2*i+1) = true ∧ ¬a i)

-- 即使相应文字原来缺失，异或也只会增加文字，故不要求外部提供消元位的证明。
def strip (c k : Nat) := Nat.xor c (Nat.shiftLeft 1 k)

def join (i x y : Nat) :=
  Nat.lor (strip x (Nat.mul 2 i)) (strip y (Nat.add (Nat.mul 2 i) 1))

theorem strip_keeps (x k j : Nat) (d : j ≠ k) (h : x.testBit j = true) :
    (strip x k).testBit j = true := by
  change (x ^^^ (1 <<< k)).testBit j = true
  rw [Nat.shiftLeft_eq, Nat.one_mul, Nat.testBit_xor,
    Nat.testBit_two_pow_of_ne (Ne.symm d),h]
  rfl

variable {a : Assignment} {x y : Nat}

theorem Holds.left (h : Holds a x) (y : Nat) : Holds a (Nat.lor x y) := by
  obtain ⟨i,t⟩ := h
  refine ⟨i,?_⟩
  change ((x ||| y).testBit (2*i) = true ∧ a i) ∨ ((x ||| y).testBit (2*i+1) = true ∧ ¬a i)
  rcases t with ⟨w,e⟩|⟨w,e⟩
  · exact .inl ⟨by simp [w],e⟩
  exact .inr ⟨by simp [w],e⟩

theorem Holds.right (h : Holds a y) (x : Nat) : Holds a (Nat.lor x y) := by
  change Holds a (x ||| y)
  rw [Nat.or_comm]; exact h.left _

theorem Holds.step (i : Nat) (l : Holds a x) (r : Holds a y) : Holds a (join i x y) := by
  by_cases t : a i
  · apply Holds.right
    obtain ⟨j,p⟩ := r
    refine ⟨j,?_⟩
    rcases p with ⟨w,h⟩|⟨w,h⟩
    · exact .inl ⟨strip_keeps _ (2*i+1) _ (by omega) w,h⟩
    have : j ≠ i := by intro e;subst j;exact h t
    exact .inr ⟨strip_keeps _ (2*i+1) _ (by omega) w,h⟩
  apply Holds.left
  obtain ⟨j,p⟩ := l
  refine ⟨j,?_⟩
  rcases p with ⟨w,h⟩|⟨w,h⟩
  · have : j ≠ i := by intro e;subst j;exact t h
    exact .inl ⟨strip_keeps _ (2*i) _ (by omega) w,h⟩
  exact .inr ⟨strip_keeps _ (2*i) _ (by omega) w,h⟩

theorem Holds.absurd (h : Holds a 0) : False := by
  simp [Holds] at h

end EpsNets3D.Transversals.Resolution
