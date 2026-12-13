module

public import EpsNetsAnalysis.TwoB.Parameters

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {J : Type} {r M : ℕ} {L : J → ℝ} {l κ ε G : ℝ}
variable {I : Inner r M L l κ ε G} {S : Scales I}

def Scales.z (S : Scales I) (b : S.P.B) := 1 - κ * (S.δ*S.D) * S.P.τ b

theorem Scales.z_range (S : Scales I) (b : S.P.B) : 3/4 ≤ S.z b ∧ S.z b ≤ 1 := by
  have k := S.o.kp
  have t := S.P.bound b
  unfold z
  constructor <;> nlinarith [S.o.k1]

theorem Scales.zp (S : Scales I) (b : S.P.B) : 0 < S.z b := by
  linarith [(S.z_range b).1]

theorem Scales.dcap (S : Scales I) : S.δ ≤ 1/100 := by
  linarith only [S.dsmall,S.xu,I.ok.e1]

theorem Scales.kcap (S : Scales I) : S.δ*S.D ≤ 1/10 := by
  nlinarith [S.dpos,S.dcap,S.du]

/-- 内表和参数均已固定后，才要求外表满足更小的误差与更大的间距。 -/
structure Merge (S : Scales I) where
  O : Layout I.A.Port
  hO : Counts O r M
  U : Chart O S.F (κ * (S.δ*S.D)) S.η S.GO

namespace Merge

variable (W : Merge S)

abbrev result := joined I.z I.A W.O S.P.block

theorem counts : Counts W.result (r+1) M :=
  joined_counts _ _ _ _ I.counts W.hO S.P.width S.P.num

def pos (g : W.O.Port) (x : ℝ) := S.δ * W.U.t g * x
def port (g : W.O.Port) (i : I.A.Port) := W.pos g (I.T.t i)
def split (g : W.O.Port) (b : S.P.B) := S.z b * W.U.t g
def ext (v : W.O.Item) := (W.U.v v).out (S.δ*S.D)
def shift (g : W.O.Port) (i : I.A.Port) :=
  correction (W.U.v (W.O.owner.symm (g,i))) S.D S.δ (W.U.t g)
    (I.T.t i) I.α (I.T.level i)
def localV (g : W.O.Port) (v : I.A.Item) :=
  (I.T.v v).ins I.α S.δ (W.U.t g) (W.shift g (I.A.home v))

def test : W.O.Row ⊕ (W.O.Port × I.A.Row) ⊕ (W.O.Port × S.P.B) → ℝ
  | .inl j => W.U.x j
  | .inr (.inl (g,j)) => W.pos g (I.T.x j)
  | .inr (.inr (g,b)) => W.split g b

def functions : W.O.Item ⊕ (W.O.Port × I.A.Item) → Curve
  | .inl i => W.ext i
  | .inr (g,i) => W.localV g i

def level (g : W.O.Port) (i : I.A.Port) :=
  (W.ext (W.O.owner.symm (g,i))).raw (W.port g i)

theorem ext_bound (g : W.O.Port) (i : I.A.Port) :
    Close (W.ext (W.O.owner.symm (g,i))) (W.port g i) 1 ε ∧
      |W.shift g i| ≤ S.ξ ∧ 1 ≤ (W.ext (W.O.owner.symm (g,i))).a := by
  have h := W.U.close (W.O.owner.symm (g,i))
  simp only [Layout.home,Layout.rank,Equiv.apply_symm_apply] at h
  exact out_control S.o h (S.law.lo i) (S.law.hi i) (W.U.ht g).1
    (I.T.ht i).1 (I.T.ht i).2 S.dpos S.dsmall S.dp S.du (by linarith [I.ok.e1])
    S.xu (S.precise i) (I.small_level i) (S.fit i)

theorem ext_info (v : W.O.Item) :
    Close (W.ext v) (W.port (W.O.home v) (W.O.rank v)) 1 ε ∧
      1 ≤ (W.ext v).a := by
  have h := W.ext_bound (W.O.home v) (W.O.rank v)
  have he : W.O.owner.symm (W.O.home v, W.O.rank v) = v := W.O.owner.symm_apply_apply _
  rw [he] at h
  exact ⟨h.1,h.2.2⟩

theorem ins_bound (g : W.O.Port) (v : I.A.Item) :
    Close (W.localV g v) (W.port g (I.A.home v)) (L (I.A.rank v).val) ε ∧
      4 / W.U.t g ≤ (W.localV g v).c := by
  exact ins_control (I.T.close v) I.ap I.au (W.U.ht g).1 (I.T.ht _).1
    (I.T.ht _).2 S.dpos S.dsmall S.xu (W.ext_bound g _).2.1

theorem ins_level (g : W.O.Port) (v : I.A.Item) :
    (W.localV g v).raw (W.port g (I.A.home v)) = W.level g (I.A.home v) :=
  ins_tie _ (I.T.common v) (W.U.ht g).1 S.dpos (I.T.ht _).1

theorem ins_score (g : W.O.Port) (v : I.A.Item) (x : ℝ) (hx : 0 < x) :
    (W.localV g v).score κ (W.pos g x) =
      I.α * (I.T.v v).score (κ*I.α) x - 4*S.δ*x + W.shift g (I.A.home v) :=
  Curve.ins_score _ _ _ _ _ _ _ S.dpos (W.U.ht g).1 hx

end Merge

end
end EpsNets3D.TwoB
